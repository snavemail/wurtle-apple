import { View, Text, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { useState } from "react";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useAuthStore } from "@/stores/authStore";
import { loginWithGoogle } from "@/utils/api";

WebBrowser.maybeCompleteAuthSession();

const GOOGLE_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || "";

const discovery = {
  authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
  tokenEndpoint: "https://oauth2.googleapis.com/token",
};

export default function LoginScreen() {
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: GOOGLE_CLIENT_ID,
      scopes: ["openid", "profile", "email"],
      redirectUri: AuthSession.makeRedirectUri(),
      responseType: AuthSession.ResponseType.IdToken,
    },
    discovery
  );

  const handleGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await promptAsync();
      if (result.type === "success" && result.params.id_token) {
        const { user, tokens } = await loginWithGoogle(result.params.id_token);
        await setAuth(user, tokens);
      } else if (result.type === "error") {
        setError("Google sign-in failed. Please try again.");
      }
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    // Apple Sign In will be implemented with expo-apple-authentication
    // For now, show a placeholder
    setError("Apple Sign In coming soon");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>WURTLE</Text>
        <Text style={styles.subtitle}>Track Your Lifts</Text>
      </View>

      <View style={styles.buttons}>
        <Pressable
          style={[styles.button, styles.googleButton]}
          onPress={handleGoogleLogin}
          disabled={loading || !request}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Continue with Google</Text>
          )}
        </Pressable>

        <Pressable
          style={[styles.button, styles.appleButton]}
          onPress={handleAppleLogin}
          disabled={loading}
        >
          <Text style={[styles.buttonText, { color: "#fff" }]}>
            Continue with Apple
          </Text>
        </Pressable>

        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f0f0f",
    padding: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 64,
  },
  title: {
    fontSize: 48,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    marginTop: 8,
  },
  buttons: {
    width: "100%",
    gap: 16,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 56,
  },
  googleButton: {
    backgroundColor: "#4285F4",
  },
  appleButton: {
    backgroundColor: "#000",
    borderWidth: 1,
    borderColor: "#333",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    color: "#ff4444",
    textAlign: "center",
    marginTop: 8,
  },
});
