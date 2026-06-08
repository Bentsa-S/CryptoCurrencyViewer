import { Text, View } from "react-native";

interface DetailDescriptionProps {
  coinName: string;
  descriptionText?: string;
}

export function DetailDescription({
  coinName,
  descriptionText,
}: DetailDescriptionProps) {
  return (
    <View className="px-3 mt-4">
      <Text className="text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">
        About {coinName}
      </Text>
      <View className="p-3 rounded-xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <Text className="text-sm leading-6 text-gray-900 dark:text-gray-100">
          {descriptionText ||
            `No descriptive information is currently available for ${coinName}.`}
        </Text>
      </View>
    </View>
  );
}
