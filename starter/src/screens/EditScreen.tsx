// src/screens/EditScreen.tsx
// Formulario para editar un ítem existente.
// Carga los datos actuales del servidor y rellena el formulario con defaultValues.
// TODO: conectar useItemById + reset en useEffect + useUpdateItem mutation.

import React, { useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { packageSchema, type PackageFormData } from '../schemas/itemSchema';
import { usePackageById, useUpdatePackage } from '../hooks/useItems';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

// ──────────────────────────────────────────────
// PANTALLA
// ──────────────────────────────────────────────

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  const { data: item, isLoading } = usePackageById(id);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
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

  useEffect(() => {
    if (item) {
      reset({
        reference: item.reference,
        customerName: item.customerName,
        driverName: item.driverName,
        destination: item.destination,
        routeName: item.routeName,
        status: item.status,
        notes: item.notes ?? '',
      });
    }
  }, [item, reset]);

  const { mutate: updatePackage, isPending } = useUpdatePackage();

  function onSubmit(data: PackageFormData): void {
    updatePackage(
      { id: Number(id), ...data },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  }

  const canSubmit = !isSubmitting && !isPending && isDirty;

  // Mientras carga los datos del servidor, mostrar indicador de carga
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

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
          Los campos se rellenan automáticamente con los datos actuales del ítem.
          Modifica lo que necesites y guarda.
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
            {isSubmitting || isPending
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Guardar cambios</Text>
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
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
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
