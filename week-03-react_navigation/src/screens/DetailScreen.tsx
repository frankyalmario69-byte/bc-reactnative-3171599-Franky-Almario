import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';
import type { Item } from '../types';

type DetailScreenRouteProp = RouteProp<HomeStackParamList, 'HomeDetail'>;

const STATUS_LABEL: Record<Item['status'], string> = {
  pending: 'Pendiente',
  in_transit: 'En tránsito',
  delivered: 'Entregado',
  failed: 'Fallido',
};

const STATUS_COLOR: Record<Item['status'], string> = {
  pending: COLORS.warning,
  in_transit: COLORS.info,
  delivered: COLORS.success,
  failed: COLORS.error,
};

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailScreenRouteProp>();
  const {
    id,
    name,
    status,
    origin,
    destination,
    driver,
    route: deliveryRoute,
    customer,
    weight,
    estimatedDelivery,
  } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.trackingCode}>{name}</Text>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_COLOR[status] + '33' }]}>
          <Text style={[styles.statusText, { color: STATUS_COLOR[status] }]}>
            {STATUS_LABEL[status]}
          </Text>
        </View>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeLabel}>ID: {id}</Text>
      </View>

      <Field label="Cliente" value={customer} />
      <Field label="Origen" value={origin} />
      <Field label="Destino" value={destination} />
      <Field label="Conductor" value={driver} />
      <Field label="Ruta" value={deliveryRoute} />
      <Field label="Peso" value={`${weight} kg`} />
      <Field label="Entrega estimada" value={estimatedDelivery} />
    </ScrollView>
  );
}

function Field({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.base,
    gap: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trackingCode: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
  statusBadge: {
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  statusText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentDim,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  badgeLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.accent,
  },
  field: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fieldLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textPrimary,
  },
});
