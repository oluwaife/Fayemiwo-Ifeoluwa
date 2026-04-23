import { StyleSheet, View, Text, ScrollView } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>

        {/* Header Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>DEVELOPER</Text>
          <View style={styles.dots}>
            <View style={[styles.dot, { opacity: 1 }]} />
            <View style={[styles.dot, { opacity: 0.5 }]} />
            <View style={[styles.dot, { opacity: 0.2 }]} />
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>

          {/* Avatar */}
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>IJ</Text>
          </View>

          <Text style={styles.name}>Ifeoluwa</Text>
          <Text style={styles.role}>JavaScript Developer</Text>

          {/* Tags */}
          <View style={styles.tags}>
            {['React Native', 'Expo', 'TypeScript'].map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Stats */}
          <View style={styles.stats}>
            {[
              { value: '24', label: 'Projects' },
              { value: '3.2k', label: 'Commits' },
              { value: '5yr', label: 'Experience' },
            ].map((stat) => (
              <View key={stat.label} style={styles.statBox}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Currently Building */}
          <Text style={styles.sectionLabel}>Currently building</Text>
          <View style={styles.buildingCard}>
            <View style={styles.buildingIcon}>
              <Text style={styles.buildingIconText}>{'</>'}</Text>
            </View>
            <View>
              <Text style={styles.buildingTitle}>Expo App</Text>
              <Text style={styles.buildingSubtitle}>app/(tabs)/index.tsx</Text>
            </View>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}

const TEAL = '#1D9E75';
const DARK = '#1D3D47';
const TEAL_LIGHT = '#E1F5EE';
const TEAL_MID = '#5DCAA5';
const TEAL_TEXT = '#0F6E56';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    maxWidth: 380,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
  },

  // Banner
  banner: {
    backgroundColor: DARK,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bannerLabel: {
    fontSize: 11,
    color: TEAL_MID,
    letterSpacing: 1.2,
    fontWeight: '500',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: TEAL_MID,
  },

  // Body
  body: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    marginTop: -34,
  },

  // Avatar
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: TEAL,
    borderWidth: 3,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '500',
    color: TEAL_LIGHT,
  },

  name: {
    fontSize: 20,
    fontWeight: '500',
    color: '#111',
    marginBottom: 2,
  },
  role: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },

  // Tags
  tags: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  tag: {
    backgroundColor: TEAL_LIGHT,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '500',
    color: TEAL_TEXT,
  },

  divider: {
    height: 0.5,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
  },

  // Stats
  stats: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '500',
    color: '#111',
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
  },

  // Currently Building
  sectionLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  buildingCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  buildingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: DARK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buildingIconText: {
    color: TEAL_MID,
    fontSize: 11,
    fontWeight: '500',
  },
  buildingTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#111',
  },
  buildingSubtitle: {
    fontSize: 11,
    color: '#666',
  },
});