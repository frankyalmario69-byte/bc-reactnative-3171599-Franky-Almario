// src/screens/CreateScreen.tsx
// Formulario para crear un nuevo ítem.
// Reutilizado de semana 06 — ya implementado con RHF + Zod.

import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { itemSchema, type ItemFormData } from '../schemas/itemSchema';
import { useCreateItem } from '../hooks/useItems';
import { STATUSES, STATUS_LABELS } from '../data/courierData';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      title: '',
      body: '',
      origin: '',
      destination: '',
      driverName: '',
      customerName: '',
      status: 'pendiente',
    },
  });

  const { mutate: createItem, isPending } = useCreateItem();

  function onSubmit(data: ItemFormData): void {
    createItem(
      {
        title: data.title,
        body: data.body ?? '',
        origin: data.origin,
        destination: data.destination,
        driverName: data.driverName,
        customerName: data.customerName,
        status: data.status,
        userId: 1,
      },
      { onSuccess: () => navigation.goBack() },
    );
  }

  const canSubmit = !isSubmitting && !isPending;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.hint}>
          Registra un nuevo paquete para envío.
        </Text>

        <FormField
          control={control}
          name="title"
          label="Contenido *"
          placeholder="Ej: Documentos legales…"
          returnKeyType="next"
          errorMessage={errors.title?.message}
        />

        <FormField
          control={control}
          name="body"
          label="Notas"
          placeholder="Notas opcionales…"
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          errorMessage={errors.body?.message}
        />

        <FormField
          control={control}
          name="origin"
          label="Origen *"
          placeholder="Ciudad de origen…"
          returnKeyType="next"
          errorMessage={errors.origin?.message}
        />

        <FormField
          control={control}
          name="destination"
          label="Destino *"
          placeholder="Ciudad de destino…"
          returnKeyType="next"
          errorMessage={errors.destination?.message}
        />

        <FormField
          control={control}
          name="driverName"
          label="Conductor *"
          placeholder="Nombre del conductor…"
          returnKeyType="next"
          errorMessage={errors.driverName?.message}
        />

        <FormField
          control={control}
          name="customerName"
          label="Cliente *"
          placeholder="Nombre del cliente…"
          errorMessage={errors.customerName?.message}
        />

        <View style={styles.field}>
          <Text style={styles.label}>Estado</Text>
          <Controller
            control={control}
            name="status"
            render={({ field: { onChange, value } }) => (
              <View style={styles.segmented}>
                {STATUSES.map((s) => (
                  <Pressable
                    key={s}
                    style={[styles.segment, value === s && styles.segmentActive]}
                    onPress={() => onChange(s)}
                  >
                    <Text style={[styles.segmentText, value === s && styles.segmentTextActive]}>
                      {STATUS_LABELS[s]}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          />
        </View>

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
          >
            {isSubmitting || isPending
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Crear paquete</Text>
            }
          </Pressable>

          <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  hint: { ...TYPOGRAPHY.caption, fontStyle: 'italic' },
  actions: { gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700' },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
  field: { gap: SPACING.xs },
  label: { ...TYPOGRAPHY.label },
  segmented: { flexDirection: 'row', gap: SPACING.xs, flexWrap: 'wrap' },
  segment: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  segmentActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  segmentText: { ...TYPOGRAPHY.caption },
  segmentTextActive: { color: COLORS.background, fontWeight: '700' },
});
