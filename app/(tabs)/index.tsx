import { useState } from "react";
import {
  View,Text,Button,TextInput,StyleSheet,ScrollView,Alert,} from "react-native";

import Flashcard from "../../components/Flashcard";
import { flashcards as initialCards } from "../../data/flashcards";
export default function HomeScreen() {
  const [cards, setCards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const currentCard = cards[index];

  const nextCard = () => {
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setShowAnswer(false);
    }
  };

  const previousCard = () => {
    if (index > 0) {
      setIndex(index - 1);
      setShowAnswer(false);
    }
  };

  const addCard = () => {
    if (!question || !answer) return;

    const newCard = {
      id: Date.now(),
      question,
      answer,
    };

    setCards([...cards, newCard]);

    setQuestion("");
    setAnswer("");
  };

  const deleteCard = () => {
    if (cards.length === 1) return;

    const updated = cards.filter((item) => item.id !== currentCard.id);

    setCards(updated);
    setIndex(0);
    setShowAnswer(false);
  };
  const editCard = () => {
    if (!question || !answer) return;

    const updated = [...cards];

    updated[index] = {
      ...updated[index],
      question,
      answer,
    };

    setCards(updated);

    setQuestion("");
    setAnswer("");
  };

  return (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.heading}>
      Flashcard Quiz App
      </Text>
      <Text style={styles.counter}>
        Card {index + 1} of {cards.length}
        </Text>
        <Flashcard
        question={currentCard.question}
        answer={currentCard.answer}
        showAnswer={showAnswer}
        />

      <View style={{ marginTop: 15 , backgroundColor: '2090c9'}}>
        <Button
          title={showAnswer ? "Hide Answer" : "Show Answer"}
          onPress={() => setShowAnswer(!showAnswer)}
          color="#2090c9"

        />
      </View>

      <View style={styles.row}>
        <Button title="Previous" color="#475569" onPress={previousCard} />

        <Button title="Next" color="#475569" onPress={nextCard} />
      </View>

      <TextInput
        placeholder="Question"
        value={question}
        onChangeText={setQuestion}
        style={styles.input}
      />

      <TextInput
        placeholder="Answer"
        value={answer}
        onChangeText={setAnswer}
        style={styles.input}
      />

      <Button title="Add Flashcard" color="#2090c9" onPress={addCard} />
      <View style={{ marginTop: 10 }}>
        <Button
          title="Edit Current Card"
          color="#475569"
          onPress={editCard}
        />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button
          title="Delete Current Card"
          color="#EF4444"
          onPress={() =>
            Alert.alert(
              "Delete Card",
              "Are you sure you want to delete this flashcard?",
              [{ text: "Cancel" }, { text: "Delete", onPress: deleteCard }],
            )
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#2c3e50cc4",
    justifyContent: "center",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#d7d2cc",
    marginBottom: 20,
    marginTop: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  counter: {
  textAlign: "center",
  fontSize: 14,
  color: "#94A3B8",
  marginBottom: 15,
  fontWeight: "500"
},
});
