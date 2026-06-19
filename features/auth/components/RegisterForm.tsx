import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import { Button, Card, Field } from '@/components/transport-ui';
import { registerSchema, RegisterFormValues } from '../schemas/auth-schemas';

type Props = {
  onSubmit: (values: RegisterFormValues) => void;
};

export function RegisterForm({ onSubmit }: Props) {
  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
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
            label="Mot de passe"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
            secureTextEntry
          />
        )}
      />
      <Button label="Creer le compte" icon="person-add-outline" onPress={handleSubmit(onSubmit)} />
    </Card>
  );
}
