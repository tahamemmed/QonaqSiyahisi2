import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Guest = {
  id: string;
  name: string;
  arrived: boolean;
};

export default function Index() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState<Guest[]>([]);

  const addGuest = () => {
    const trimmed = name.trim();

    if (!trimmed) return;

    const exists = guests.some(
      (guest) => guest.name.toLowerCase() === trimmed.toLowerCase(),
    );

    if (exists) return;

    setGuests([
      ...guests,
      {
        id: Date.now().toString(),
        name: trimmed,
        arrived: false,
      },
    ]);

    setName("");
  };

  const toggleGuest = (id: string) => {
    setGuests(
      guests.map((guest) =>
        guest.id === id ? { ...guest, arrived: !guest.arrived } : guest,
      ),
    );
  };

  const deleteGuest = (id: string) => {
    setGuests(guests.filter((guest) => guest.id !== id));
  };

  const deleteArrived = () => {
    setGuests(guests.filter((guest) => !guest.arrived));
  };

  const arrivedCount = guests.filter((g) => g.arrived).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Qonaq Siyahısı</Text>

      <Text style={styles.count}>
        Ümumi: {guests.length}, gəldi: {arrivedCount}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Qonağın adını yaz..."
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity style={styles.addButton} onPress={addGuest}>
        <Text style={styles.buttonText}>Əlavə et</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.clearButton} onPress={deleteArrived}>
        <Text style={styles.buttonText}>Gələnləri sil</Text>
      </TouchableOpacity>

      {guests.length === 0 ? (
        <Text style={styles.empty}>Siyahı boşdur</Text>
      ) : (
        <FlatList
          data={guests}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.guest}>
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => toggleGuest(item.id)}
              >
                <Text
                  style={[styles.guestName, item.arrived && styles.arrived]}
                >
                  {item.name} {item.arrived ? "✓" : ""}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteGuest(item.id)}
              >
                <Text style={styles.buttonText}>Sil</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  count: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  clearButton: {
    backgroundColor: "#dc2626",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  guest: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  guestName: {
    fontSize: 17,
  },
  arrived: {
    color: "green",
    textDecorationLine: "line-through",
  },
  deleteButton: {
    backgroundColor: "#ef4444",
    padding: 9,
    borderRadius: 7,
  },
  empty: {
    textAlign: "center",
    fontSize: 17,
    color: "gray",
  },
});
