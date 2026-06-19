import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import { Button, Card, Field } from '@/components/transport-ui';
import type { User } from '@/services/api';
import { profileSchema, ProfileFormValues } from '../schemas/auth-schemas';

type Props = {
  user: User;
  onSubmit: (values: ProfileFormValues) => void;
};

export function ProfileForm({ user, onSubmit }: Props) {
  const { control, handleSubmit } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      password: ''
    }
  });

  return (
    <Card>
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <Field label="Nom" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Field
            label="Email"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <Field
            label="Nouveau mot de passe"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
            secureTextEntry
          />
        )}
      />
      <Button label="Enregistrer" icon="save-outline" onPress={handleSubmit(onSubmit)} />
    </Card>
  );
}
