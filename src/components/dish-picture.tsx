import { StyleSheet, Text, View } from 'react-native';

type Props = {
  emoji: string;
  size: number; // width and height in pixels
};

// The picture of a dish: an emoji on a light terracotta tile.
// Replace with <Image> when the restaurant sends real photos.
export function DishPicture({ emoji, size }: Props) {
  return (
    <View style={[styles.tile, { width: size, height: size, borderRadius: size / 6 }]}>
      <Text style={{ fontSize: size * 0.55 }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: '#F3DCCB',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
