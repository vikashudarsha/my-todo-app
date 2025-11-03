import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Dialog,
  Toast,
} from "react-native-alert-notification";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootParamLsit } from "../../App";



type SignupNavigationProps = NativeStackNavigationProp<RootParamLsit, "Signup">;


const PUBLIC_URL = "https://028cdf6ad01a.ngrok-free.app";

export default function SignUpScreen() {


  const [image, setImage] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState("0");

  const [getCities, setCities] = React.useState<{ id: number; name: string }[]>([]);
  const [getFullName, setFullName] = React.useState("");
  const [getUsername, setUsername] = React.useState("");
  const [getEmail, setEmail] = React.useState("");
  const [getPassword, setPassword] = React.useState("");
  const [getConfirmPassword, setConfirmPassword] = React.useState("");

  useEffect(() => {
    const loadCities = async () => {
      const response = await fetch(PUBLIC_URL + "/Mytodoapp/Cities");

      if (response.ok) {
        const json = await response.json();
        setCities(json);
        console.log(json);
      } else {
        console.error("City data loading failed!");
      }
    };
    loadCities();
  }, []);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    var result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  const navigation = useNavigation<SignupNavigationProps>();

  return (
    <AlertNotificationRoot>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollcontent}
      >
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Create Account</Text>
          <Text style={styles.subTitle}>
            Fill in the information below to create your account.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.imageContainer}>
            <Pressable onPress={pickImage} style={styles.imageUploader}>
              {image ? (
                <Image source={{ uri: image }} style={styles.profileImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imageText}>+</Text>
                  <Text style={styles.imageLabel}>Add Image</Text>
                </View>
              )}
            </Pressable>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              placeholder="Insert your full name"
              style={styles.input}
              onChangeText={setFullName}
              value={getFullName}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              placeholder="Insert your username"
              style={styles.input}
              onChangeText={setUsername}
              value={getUsername}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="Insert your email"
              style={styles.input}
              keyboardType="email-address"
              onChangeText={setEmail}
              value={getEmail}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Create new password"
              style={styles.input}
              secureTextEntry
              onChangeText={setPassword}
              value={getPassword}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              placeholder="Confirm your password"
              style={styles.input}
              secureTextEntry
              onChangeText={setConfirmPassword}
              value={getConfirmPassword}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>City</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedCity}
                style={styles.picker}
                onValueChange={(itemValue) => setSelectedCity(itemValue)}

              >
                <Picker.Item label="Select your city" value="0" key={0} />

                {getCities.map((city) => (
                  <Picker.Item
                    key={city.id}
                    label={city.name}
                    value={city.id}
                  />
                ))}
              </Picker>
            </View>
          </View>

          <View style={styles.buttonContainer}>
                   <Pressable
              style={styles.saveButton}
              onPress={async () => {
                if (
                  !getFullName ||
                  !getUsername ||
                  !getEmail ||
                  !getPassword ||
                  !getConfirmPassword ||
                  image == null ||
                  !selectedCity
                ) {
                  Toast.show({
                    type: ALERT_TYPE.DANGER,
                    title: "WARNING",
                    textBody: "Please fill required data",
                  });
                  return;
                }

                let formData = new FormData();
                formData.append("fullName", getFullName);
                formData.append("username", getUsername);
                formData.append("email", getEmail);
                formData.append("password", getPassword);
                formData.append("confirmPassword", getConfirmPassword);
                formData.append("city", selectedCity);

                if (image) {
                  formData.append("profileImage", {
                    uri: image,
                    name: "profile.jpg",
                    type: "image/jpg"
                  } as any);
                }
                const response = await fetch(
                  PUBLIC_URL + "/Mytodoapp/NewAccount",
                  {
                    method: "POST",
                    body: formData
                  }
                );
                if (response.ok) {
                  const json = await response.json();
                  if (json.status) {
                    Toast.show({
                      type: ALERT_TYPE.SUCCESS,
                      title: "Success",
                      textBody: "Congrats! Account created succussfully",
                    });

                    setFullName("");
                    setUsername("");
                    setEmail("");
                    setPassword("");
                    setConfirmPassword("");
                    setSelectedCity("0");
                    setImage(null);
                    //ok=>Home
                    navigation.navigate("Home")

                  } else {
                    Toast.show({
                      type: ALERT_TYPE.DANGER,
                      title: "WARNING",
                      textBody: json.message,
                    });
                  }


                } else {
                  console.log("error");
                  Toast.show({
                    type: ALERT_TYPE.DANGER,
                    title: "WARNING",
                    textBody: "Something went wrong. Account creation failed!",
                  });
                }
              }}
            >
              <Text
                style={styles.saveButtonText}
                // onPress={() => navigation.navigate("Home")}
              >
                Create Account
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </AlertNotificationRoot>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f9", // light background
  },
  scrollcontent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E293B", // dark slate
    marginBottom: 6,
  },
  subTitle: {
    fontSize: 16,
    color: "#64748B", // muted slate
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 25,
  },
  imageUploader: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#94A3B8",
    borderStyle: "dashed",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  imagePlaceholder: {
    alignItems: "center",
  },
  imageText: {
    fontSize: 40,
    color: "#94A3B8",
    marginBottom: 2,
  },
  imageLabel: {
    fontSize: 14,
    color: "#94A3B8",
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#F8FAFC",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
  },
  picker: {
    height: 50,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },
  backButton: {
    width: "45%",
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#CBD5E1",
  },
  backButtonText: {
    color: "#475569",
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    width: "50%",
    backgroundColor: "#3B82F6", // modern blue
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#3B82F6",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});


