// ============================================================
// SCREEN: HomeScreen
// ============================================================
// Dominio: Empresa de Mensajería / Courier
// Aprendiz: Franky Almario
//
// Pantalla principal: header con nombre del dominio,
// barra de estadísticas y lista de tarjetas con ScrollView.
// ============================================================

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { DomainCard } from '../types';
import { ItemCard } from '../components/ItemCard';
import { MOCK_ITEMS } from '../data/mockData';

interface StatItem {
  label: string;
  count: number;
  emoji: string;
}

function getStats(): StatItem[] {
  return [
    {
      label: 'Paquetes',
      count: MOCK_ITEMS.filter((item) => item.category === 'package').length,
      emoji: '📦',
    },
    {
      label: 'Rutas',
      count: MOCK_ITEMS.filter((item) => item.category === 'route').length,
      emoji: '🗺️',
    },
    {
      label: 'Conductores',
      count: MOCK_ITEMS.filter((item) => item.category === 'driver').length,
      emoji: '🚴',
    },
    {
      label: 'Clientes',
      count: MOCK_ITEMS.filter((item) => item.category === 'customer').length,
      emoji: '👤',
    },
  ];
}

export function HomeScreen(): React.JSX.Element {
  const DOMAIN_TITLE = '🚚 CourierApp';
  const DOMAIN_SUBTITLE = 'Empresa de Mensajería — Franky Almario';

  const stats: StatItem[] = getStats();

  function handleItemPress(item: DomainCard): void {
    Alert.alert(
      item.name,
      `${item.subtitle}\n\n${item.detail}\n\nCategoría: ${item.badge}`,
      [{ text: 'Cerrar', style: 'cancel' }]
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1117" />

      {/* ====== HEADER ====== */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{DOMAIN_TITLE}</Text>
        <Text style={styles.headerSubtitle}>{DOMAIN_SUBTITLE}</Text>
      </View>

      {/* ====== BARRA DE ESTADÍSTICAS ====== */}
      <View style={styles.statsBar}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.statItem}>
            <Text style={styles.statEmoji}>{stat.emoji}</Text>
            <Text style={styles.statCount}>{stat.count}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* ====== TÍTULO DE SECCIÓN ====== */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Elementos registrados</Text>
        <Text style={styles.sectionCount}>{MOCK_ITEMS.length} items</Text>
      </View>

      {/* ====== LISTA DE TARJETAS ====== */}
      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {MOCK_ITEMS.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onPress={handleItemPress}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117',
  },

  // ---- Header ----
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#21262d',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f0f6fc',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#8b949e',
    marginTop: 4,
  },

  // ---- Barra de estadísticas ----
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 14,
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: '#161b22',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  statItem: {
    alignItems: 'center',
    gap: 2,
  },
  statEmoji: {
    fontSize: 20,
  },
  statCount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f0f6fc',
  },
  statLabel: {
    fontSize: 10,
    color: '#8b949e',
    fontWeight: '600',
    letterSpacing: 0.3,
  },

  // ---- Título de sección ----
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f0f6fc',
  },
  sectionCount: {
    fontSize: 12,
    color: '#6e7681',
    fontWeight: '500',
  },

  // ---- Lista ----
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
});
