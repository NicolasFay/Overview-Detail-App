import { Pressable, Text, StyleSheet, Image, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w185';

export default function ListRow({ movie }) {
  const navigation = useNavigation();

  return (
    <Pressable style={styles.row} onPress={() => navigation.navigate('Detail', { movie })}>
      {movie.poster_path ? (
        <Image
          source={{ uri: POSTER_BASE + movie.poster_path }}
          style={styles.poster}
        />
      ) : (
        <View style={[styles.poster, styles.noPoster]} />
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{movie.title}</Text>
        <Text>Released: {movie.release_date || 'N/A'}</Text>
        <Text>Rating: {movie.vote_average}/10</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  poster: { width: 60, height: 90},
  noPoster: { backgroundColor: '#ccc' },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: '600' },
});