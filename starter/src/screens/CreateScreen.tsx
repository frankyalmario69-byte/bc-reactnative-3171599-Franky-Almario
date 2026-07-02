// src/screens/CreateScreen.tsx
// Formulario para crear un nuevo ítem.
// TODO: conectar useForm + zodResolver + useCreateItem mutation.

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
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { packageSchema, type PackageFormData } from '../schemas/itemSchema';
import { useCreatePackage } from '../hooks/useItems';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

// ──────────────────────────────────────────────
// PANTALLA
// ──────────────────────────────────────────────

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PackageFormData>({
    resolver: zodResolver(packageSchema),
    defaultValues: {
      reference: '',
      customerName: '',
      driverName: '',
      destination: '',
      routeName: '',
      status: 'Pendiente',
      notes: '',
    },
  });

  const { mutate: createPackage } = useCreatePackage();

  function onSubmit(data: PackageFormData): void {
    createPackage(data, {
      onSuccess: () => navigation.goBack(),
    });
  }

  const canSubmit = !isSubmitting;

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
          Adapta los campos de este formulario a tu dominio asignado.
        </Text>

        <FormField
          control={control}
          name="reference"
          label="Referencia *"
          placeholder="PKG-1234"
          returnKeyType="next"
          errorMessage={errors.reference?.message}
        />

        <FormField
          control={control}
          name="customerName"
          label="Cliente *"
          placeholder="Nombre del cliente"
          returnKeyType="next"
          errorMessage={errors.customerName?.message}
        />

        <FormField
          control={control}
          name="driverName"
          label="Conductor *"
          placeholder="Nombre del conductor"
          returnKeyType="next"
          errorMessage={errors.driverName?.message}
        />

        <FormField
          control={control}
          name="destination"
          label="Destino *"
          placeholder="Dirección de entrega"
          returnKeyType="next"
          errorMessage={errors.destination?.message}
        />

        <FormField
          control={control}
          name="routeName"
          label="Ruta *"
          placeholder="Nombre de la ruta"
          returnKeyType="next"
          errorMessage={errors.routeName?.message}
        />

        <FormField
          control={control}
          name="status"
          label="Estado *"
          placeholder="Pendiente, En tránsito, Entregado, Cancelado"
          returnKeyType="next"
          errorMessage={errors.status?.message}
        />

        <FormField
          control={control}
          name="notes"
          label="Notas"
          placeholder="Observaciones del paquete"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          errorMessage={errors.notes?.message}
        />

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
          >
            {isSubmitting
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

// ──────────────────────────────────────────────
// ESTILOS
// ──────────────────────────────────────────────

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
});
