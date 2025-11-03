package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.City;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import model.Util;
import org.hibernate.Session;
import org.hibernate.Transaction;

/**
 *
 * @author Vikash
 */
@WebServlet(name = "NewAccount", urlPatterns = {"/NewAccount"})
@MultipartConfig
public class NewAccount extends HttpServlet {

    private static final String UPLOAD_PATH = "profile_image";

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        JsonObject responeObject = new JsonObject();
        responeObject.addProperty("status", Boolean.FALSE);

        String fullName = request.getParameter("fullName");
        String username = request.getParameter("username");
        String email = request.getParameter("email");
        String password = request.getParameter("password");
        String confirmPassword = request.getParameter("confirmPassword");
        String selectedCity = request.getParameter("city");

        Part filePart = request.getPart("profileImage");

        try {
            if (fullName == null || fullName.isEmpty()) {
                responeObject.addProperty("message", "Full name is required!");
            } else if (username == null || username.isEmpty()) {
                responeObject.addProperty("message", "User name is required!");
            } else if (email == null || email.isEmpty()) {
                responeObject.addProperty("message", "Email is required!");
            } else if (!Util.isEmailValid(email)) {
                responeObject.addProperty("message", "Enter valid email address");
            } else if (password == null || password.isEmpty()) {
                responeObject.addProperty("message", "Password is required!");
            } else if (!Util.isPasswordValid(password)) {
                responeObject.addProperty("message", "The password must contain at least uppercase, lowercase,"
                        + " number, special character and be minimum eight characters long!");
            } else if (!password.equals(confirmPassword)) {
                responeObject.addProperty("message", "Password didn't match!");
            } else if (Integer.parseInt(selectedCity) == 0) {
                responeObject.addProperty("message", "Select a valid city");
            } else if (filePart == null || filePart.getSize() == 0) {
                responeObject.addProperty("message", "Profile image is required");
            } else {

                // Save image
                String appPath = getServletContext().getRealPath("");
                String newPath = appPath.replace("build" + File.separator + "web",
                        "web" + File.separator + UPLOAD_PATH);
                File uploadDir = new File(newPath);
                if (!uploadDir.exists()) {
                    uploadDir.mkdir();
                }
                String fileName = System.currentTimeMillis() + "_profile.png";
                File profile = new File(uploadDir, fileName);
                Files.copy(filePart.getInputStream(), profile.toPath(), StandardCopyOption.REPLACE_EXISTING);

                // Hibernate save
                Session s = HibernateUtil.getSessionFactory().openSession();
                Transaction tx = s.beginTransaction();

                City city = (City) s.get(City.class, Integer.valueOf(selectedCity));
                User user = new User(fullName, username, email, password, fileName, new Date(), city);
                s.save(user);

                tx.commit();
                s.close();

                responeObject.addProperty("status", true);
                responeObject.addProperty("message", "Account created successfully!");
            }

        } catch (Exception e) {
            e.printStackTrace();
            responeObject.addProperty("message", "Server error: " + e.getMessage());
        }

        Gson gson = new Gson();
        String toJson = gson.toJson(responeObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
    }
}
