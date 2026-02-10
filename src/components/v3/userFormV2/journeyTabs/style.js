import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    formTabHeader: {
        backgroundColor: "#ffffff",
        borderBottomWidth: 1,
        borderBottomColor: "#e3eaf9",
        paddingVertical: 10,
    },
    formTabHeaderContent: {
        alignItems: "center",
        paddingHorizontal: 16,
    },
    tabButton: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginHorizontal: 4,
        borderRadius: 8,
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "transparent",
        minWidth: 80,
        alignItems: "center",
        justifyContent: "center",
    },
    tabButtonActive: {
        backgroundColor: "#0065ff",
        borderColor: "#0065ff",
    },
    tabButtonText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#666666",
        textAlign: "center",
    },
    tabButtonTextActive: {
        color: "#ffffff",
        fontWeight: "600",
    },
    // Additional styles for custom className support
    primary: {
        backgroundColor: "#0065ff",
        borderColor: "#0065ff",
    },
    secondary: {
        backgroundColor: "#f8f9fa",
        borderColor: "#dee2e6",
    },
    outline: {
        backgroundColor: "transparent",
        borderColor: "#0065ff",
    },
});
