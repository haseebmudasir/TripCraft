import { StyleSheet } from 'react-native';

export const authStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1 },
    keyboardView: { flex: 1 },
    scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    logoWrap: { alignItems: 'center', marginBottom: 32 },
    logoIcon: { marginBottom: 8 },
    appName: { fontSize: 32, fontWeight: '800', color: theme.primary },
    tagline: { fontSize: 14, color: theme.textLight, marginTop: 4 },
    title: { fontSize: 26, fontWeight: '700', color: theme.text, marginBottom: 24 },
    formContainer: { gap: 12 },
    label: { fontSize: 13, fontWeight: '600', color: theme.textLight, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderColor: theme.border,
      borderRadius: 12,
      backgroundColor: theme.card,
      paddingHorizontal: 14,
      marginBottom: 4,
    },
    textInput: {
      flex: 1,
      paddingVertical: 14,
      fontSize: 15,
      color: theme.text,
    },
    eyeButton: { padding: 8 },
    errorText: { color: theme.danger, fontSize: 13, textAlign: 'center', marginBottom: 4 },
    authButton: {
      backgroundColor: theme.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 8,
    },
    buttonText: { color: theme.white, fontWeight: '700', fontSize: 16 },
    linkContainer: { alignItems: 'center', marginTop: 12 },
    linkText: { color: theme.textLight, fontSize: 14 },
    linkBold: { color: theme.primary, fontWeight: '700' },
  });
