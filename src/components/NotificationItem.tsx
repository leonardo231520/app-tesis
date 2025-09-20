import { View, Text, StyleSheet } from "react-native";

type NotificationItemProps = {
  message: string;
  timestamp: string;
};

const NotificationItem = ({ message, timestamp }: NotificationItemProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
      <Text style={styles.timestamp}>{timestamp}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  message: { fontSize: 16 },
  timestamp: { fontSize: 12, color: "#666" },
});

export default NotificationItem;