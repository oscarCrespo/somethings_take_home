import { Text } from "react-native";

export function TitleText({ text }: { text: string }) {
    return (
        <Text style={{ fontSize: 32, fontWeight: 'bold' }}>{text}</Text>
    )
}