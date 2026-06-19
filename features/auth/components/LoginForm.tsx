import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import { Button, Card, Field } from '@/components/transport-ui';
import { loginSchema, LoginFormValues } from '../schemas/auth-schemas';

type Props = {
  onSubmit: (values: LoginFormValues) => void;
};

export function LoginForm({ onSubmit }: Props) {
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'alice@mail.com',
      password: 'password123'
    }
  });

  return (
    <Card>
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
      <Button label="Se connecter" icon="log-in-outline" onPress={handleSubmit(onSubmit)} />
    </Card>
  );
}
