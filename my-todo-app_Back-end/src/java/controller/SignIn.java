package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "SignIn", urlPatterns = {"/SignIn"})
public class SignIn extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        Gson gson = new Gson();
        JsonObject user = gson.fromJson(request.getReader(), JsonObject.class);
        String email = user.get("email").getAsString();
        String password = user.get("password").getAsString();

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false); // default false

        try {
            if (email.isEmpty()) {
                responseObject.addProperty("message", "Email can not be empty!");
            } else if (!Util.isEmailValid(email)) {
                responseObject.addProperty("message", "Please enter a valid email!");
            } else if (password.isEmpty()) {
                responseObject.addProperty("message", "Password can not be empty!");
            } else if (!Util.isPasswordValid(password)) {
                responseObject.addProperty("message", 
                        "The password must contain at least an uppercase, lowercase, number, "
                        + "special character, and be minimum eight characters long!");
            } else {
                // Hibernate session
                SessionFactory sessionFactory = HibernateUtil.getSessionFactory();
                Session s = sessionFactory.openSession();

                try {
                    Criteria c = s.createCriteria(User.class);
                    c.add(Restrictions.eq("email", email));
                    c.add(Restrictions.eq("password", password));

                    if (c.list().isEmpty()) {
                        responseObject.addProperty("message", "Invalid credentials!");
                    } else {
                        User u = (User) c.list().get(0);

                        // set session
                        HttpSession httpSession = request.getSession();
                        httpSession.setAttribute("user", u);

                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "Login successful!");
                        responseObject.addProperty("userEmail", u.getEmail());
                        responseObject.addProperty("userId", u.getId());
                    }
                } finally {
                    s.close();
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            responseObject.addProperty("message", "Server error: " + e.getMessage());
        }

        // Send JSON response
        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.getWriter().write(toJson);
    }
}
