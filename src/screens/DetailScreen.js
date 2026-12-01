import { ScrollView, Text, Image, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { movie } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {movie.poster_path && (
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
          style={{ width: '100%', height: 400 }}
          resizeMode="contain"
        />
      )}
      <Text style={styles.name}>{movie.title}</Text>
      <Text>Original title: {movie.original_title}</Text>
      <Text>Language: {movie.original_language}</Text>
      <Text>Release date: {movie.release_date}</Text>
      <Text>Rating: {movie.vote_average} ({movie.vote_count} votes)</Text>
      <Text>Popularity: {movie.popularity}</Text>
      <Text>Adult: {movie.adult ? 'Yes' : 'No'}</Text>
      <Text>{movie.overview}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 8 },
  name: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
});