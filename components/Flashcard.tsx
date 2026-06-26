import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  question: string;
  answer: string;
  showAnswer: boolean;
};

export default function Flashcard({ question, answer, showAnswer }: Props) {
  return (
    <>
      {/* Question Card */}
      <View style={styles.card}>
        <Text style={styles.label}>📖 Question</Text>

        <Text style={styles.question}>{question}</Text>
      </View>

      {/* Answer Card */}
      {showAnswer && (
        <View style={styles.answerCard}>
          <Text style={styles.label}>✅ Answer</Text>

          <Text style={styles.answer}>{answer}</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#DBEAFE",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 18,
    width: "100%",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  answerCard: {
    backgroundColor: "#bfeed6",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 18,
    width: "100%",
    marginTop: 10,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#475569",
    marginBottom: 6,
  },

  question: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    color: "#0a0909",
  },

  answer: {
    fontSize: 18,
    textAlign: "center",
    color: "#0a0909",
    fontWeight: "600",
  },
});
