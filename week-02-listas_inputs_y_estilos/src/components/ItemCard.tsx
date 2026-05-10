import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Item, PackageStatus } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../theme';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

const STATUS_LABEL: Record<PackageStatus, string> = {
  pendiente: 'Pendiente',
  en_ruta: 'En ruta',
  entregado: 'Entregado',
  retornado: 'Retornado',
};

const STATUS_COLOR: Record<PackageStatus, string> = {
  pendiente: COLORS.info,
  en_ruta: COLORS.warning,
  entregado: COLORS.success,
  retornado: COLORS.error,
};

export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  const statusColor = STATUS_COLOR[item.status];

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={item.name}
    >
      <View style={styles.header}>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        <View style={[styles.badge, { backgroundColor: `${statusColor}33` }]}>
          <Text style={[styles.badgeText, { color: statusColor }]}>
            {STATUS_LABEL[item.status]}
          </Text>
        </View>
      </View>

      <Text style={styles.tracking}>{item.trackingNumber}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Cliente</Text>
        <Text style={styles.value} numberOfLines={1}>{item.customer}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Destino</Text>
        <Text style={styles.value} numberOfLines={1}>{item.destination}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Conductor</Text>
        <Text style={styles.value}>{item.driver}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.meta}>{item.weightKg} kg</Text>
        <Text style={styles.meta}>Entrega: {item.estimatedDelivery}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  itemName: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginRight: SPACING.sm,
  },
  tracking: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.accent,
    fontWeight: TYPOGRAPHY.weight.semibold,
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  label: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textMuted,
    width: 72,
  },
  value: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  meta: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.textMuted,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },
});
