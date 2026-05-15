import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

const StreakDashboard = () => {
  const streak = useSelector((state: RootState) => state.streak);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [streak]);

  const StatCard = ({ label, value, icon }: { label: string; value: number | string; icon: string }) => (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const StreakFlame = () => (
    <View style={styles.streakContainer}>
      <Text style={styles.flameEmoji}>🔥</Text>
      <Text style={styles.streakNumber}>{streak.currentStreak}</Text>
      <Text style={styles.streakLabel}>Day Streak</Text>
      {streak.currentStreak === streak.longestStreak && streak.currentStreak > 0 && (
        <Text style={styles.recordLabel}>🏆 New Record!</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🎮 Reading Stats</Text>
        </View>

        <StreakFlame />

        <View style={styles.statsGrid}>
          <StatCard
            label="Longest Streak"
            value={streak.longestStreak}
            icon="⭐"
          />
          <StatCard
            label="Books Read"
            value={streak.totalBooksRead}
            icon="📚"
          />
          <StatCard
            label="Pages Read"
            value={streak.totalPagesRead}
            icon="📖"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎯 Goals</Text>
          <View style={styles.goalItem}>
            <Text style={styles.goalText}>Read for 7 consecutive days</Text>
            <View style={styles.goalProgress}>
              <View
                style={[
                  styles.goalBar,
                  { width: `${(streak.currentStreak / 7) * 100}%` },
                ]}
              />
            </View>
            <Text style={styles.goalStat}>{streak.currentStreak} / 7 days</Text>
          </View>

          <View style={styles.goalItem}>
            <Text style={styles.goalText}>Finish 10 books this month</Text>
            <View style={styles.goalProgress}>
              <View
                style={[
                  styles.goalBar,
                  { width: `${(streak.totalBooksRead / 10) * 100}%` },
                ]}
              />
            </View>
            <Text style={styles.goalStat}>{streak.totalBooksRead} / 10 books</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏆 Achievements</Text>
          <View style={styles.badges}>
            {streak.currentStreak >= 1 && (
              <View style={styles.badge}>
                <Text style={styles.badgeIcon}>🔥</Text>
                <Text style={styles.badgeText}>Day 1</Text>
              </View>
            )}
            {streak.currentStreak >= 7 && (
              <View style={styles.badge}>
                <Text style={styles.badgeIcon}>⭐</Text>
                <Text style={styles.badgeText}>Week</Text>
              </View>
            )}
            {streak.totalBooksRead >= 5 && (
              <View style={styles.badge}>
                <Text style={styles.badgeIcon}>📚</Text>
                <Text style={styles.badgeText}>5 Books</Text>
              </View>
            )}
            {streak.totalBooksRead >= 10 && (
              <View style={styles.badge}>
                <Text style={styles.badgeIcon}>🎓</Text>
                <Text style={styles.badgeText}>Bookworm</Text>
              </View>
            )}
            {streak.longestStreak >= 30 && (
              <View style={styles.badge}>
                <Text style={styles.badgeIcon}>👑</Text>
                <Text style={styles.badgeText}>Legend</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  header: {
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  streakContainer: {
    backgroundColor: '#fff',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  flameEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 5,
  },
  streakLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  recordLabel: {
    marginTop: 10,
    fontSize: 12,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  goalItem: {
    marginBottom: 15,
  },
  goalText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginBottom: 8,
  },
  goalProgress: {
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 5,
  },
  goalBar: {
    height: '100%',
    backgroundColor: '#34C759',
  },
  goalStat: {
    fontSize: 12,
    color: '#999',
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  badge: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  badgeIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  badgeText: {
    fontSize: 10,
    color: '#333',
    fontWeight: '600',
  },
});

export default StreakDashboard;
