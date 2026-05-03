// ============================================================
// COMPONENT: ItemCard
// ============================================================
// Dominio: Empresa de Mensajería / Courier
// Aprendiz: Franky Almario
//
// Tarjeta reutilizable que muestra un elemento del dominio.
// Layout vertical: imagen arriba, info abajo.
// Badge con color por categoría. Pressable con feedback visual.
// ============================================================

import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { DomainCard } from '../types';

interface ItemCardProps {
  item: DomainCard;
  onPress: (item: DomainCard) => void;
}

export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed ? styles.cardPressed : undefined,
      ]}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imageUri }}
        style={styles.cardImage}
        resizeMode="cover"
      />

      <View style={styles.cardBody}>
        <View style={[styles.badge, { backgroundColor: item.badgeColor }]}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>

        <Text style={styles.cardName} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.cardSubtitle} numberOfLines={1}>
          {item.subtitle}
        </Text>

        <Text style={styles.cardDetail} numberOfLines={2}>
          {item.detail}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161b22',
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },
  cardPressed: {
    opacity: 0.85,
    borderColor: '#58a6ff',
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 14,
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f0f6fc',
    marginTop: 2,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#8b949e',
  },
  cardDetail: {
    fontSize: 12,
    color: '#6e7681',
    marginTop: 2,
    lineHeight: 18,
  },
});
