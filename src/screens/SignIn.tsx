import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
    KeyboardAvoidingView,
} from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootParamLsit } from "../../App";

const PUBLIC_URL = "https://028cdf6ad01a.ngrok-free.app";

type SignInNavigationProps = NativeStackNavigationProp<RootParamLsit, "SignIn">;
type SignupNavigationProps = NativeStackNavigationProp<RootParamLsit, "Signup">;



export default function SignInScreen() {
    const navigation = useNavigation<SignInNavigationProps>();
const navigation1 = useNavigation<SignupNavigationProps>();
    
    const [getEmail, setEmail] = React.useState("");
    const [getPassword, setPassword] = React.useState("");

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <AlertNotificationRoot>
                <ScrollView contentContainerStyle={styles.subcontainer}>
                    
                    {/* Header */}
                    <Text style={styles.headerText}>Welcome Back 👋</Text>
                    <Text style={styles.subHeaderText}>
                        Sign in to continue to your tasks
                    </Text>

                    {/* Email */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Email Address</Text>
                        <TextInput
                            inputMode="email"
                            style={styles.input}
                            placeholder="Enter your email"
                            placeholderTextColor="#aaa"
                            onChangeText={setEmail}
                            value={getEmail}
                        />
                    </View>

                    {/* Password */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            secureTextEntry
                            style={styles.input}
                            placeholder="Enter your password"
                            placeholderTextColor="#aaa"
                            onChangeText={setPassword}
                            value={getPassword}
                        />
                    </View>

                    {/* Sign In Button */}
                    <Pressable
                        style={styles.button}
                        onPress={async () => {
                            const loginDetails = { email: getEmail, password: getPassword };
                            const response = await fetch(PUBLIC_URL + "/Mytodoapp/SignIn", {
                                method: "POST",
                                body: JSON.stringify(loginDetails),
                                headers: {
                                    "Content-Type": "application/json",
                                },
                            });

                            if (response.ok) {
                                const json = await response.json();
                                if (json.status) {
                                    Toast.show({
                                        type: ALERT_TYPE.SUCCESS,
                                        title: "Success",
                                        textBody: "Congrats! Login successful 🎉",
                                    });
                                    navigation.navigate("Home");
                                } else {
                                    Toast.show({
                                        type: ALERT_TYPE.WARNING,
                                        title: "Warning",
                                        textBody: json.message,
                                    });
                                }
                            } else {
                                Toast.show({
                                    type: ALERT_TYPE.DANGER,
                                    title: "Error",
                                    textBody: "Something went wrong. Please try again.",
                                });
                            }
                        }}
                    >
                        <Text style={styles.btnText}>Sign In</Text>
                    </Pressable>

                    {/* Create Account */}
                    <Pressable style={styles.createButton}>
                        <Text style={styles.createBtnText} onPress={() => navigation1.navigate("Signup")}>Create Account</Text>
                    </Pressable>
                </ScrollView>
            </AlertNotificationRoot>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
        paddingHorizontal: 20,
    },
    subcontainer: {
        flexGrow: 1,
        justifyContent: "center",
        paddingVertical: 40,
    },
    headerText: {
        fontWeight: "bold",
        fontSize: 30,
        color: "#1d3557",
        textAlign: "center",
    },
    subHeaderText: {
        fontSize: 16,
        color: "#6c757d",
        textAlign: "center",
        marginBottom: 30,
    },
    inputContainer: {
        marginBottom: 15,
    },
    label: {
        fontWeight: "600",
        fontSize: 16,
        color: "#495057",
        marginBottom: 6,
    },
    input: {
        borderColor: "#ced4da",
        borderWidth: 1,
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 15,
        fontSize: 16,
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    button: {
        backgroundColor: "#0077b6",
        justifyContent: "center",
        alignItems: "center",
        height: 55,
        borderRadius: 12,
        marginTop: 20,
        shadowColor: "#0077b6",
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 3,
    },
    btnText: {
        fontWeight: "bold",
        fontSize: 18,
        color: "white",
    },
    createButton: {
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25,
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#0077b6",
    },
    createBtnText: {
        fontWeight: "600",
        fontSize: 16,
        color: "#0077b6",
    },
});
