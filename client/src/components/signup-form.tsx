import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import useAuth from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export function SignupForm({ className, ...props }: React.ComponentProps<'form'>) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [nameError, setNameError] = useState<null | string>(null);
    const [emailError, setEmailError] = useState<null | string>(null);
    const [passwordError, setPasswordError] = useState<null | string>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<null | string>(null);
    const { register } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (nameError || emailError || passwordError) return;

        if (!name) {
            setNameError('Name is required');
            return;
        }
        if (!email) {
            setEmailError('Email is required');
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setEmailError('Invalid email');
            return;
        }

        if (!password) {
            setPasswordError('Password is required');
            return;
        }

        try {
            setLoading(true);
            await register({ name, email, password });
            navigate('/mytrips');
        } catch (error) {
            console.error(error);
            setError(error instanceof Error ? error.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className={cn('flex flex-col gap-6', className)} {...props} onSubmit={handleSubmit}>
            <FieldGroup>
                <div className="flex flex-col items-center gap-1 text-center">
                    <h1 className="text-2xl font-bold">Create your account</h1>
                    <p className="text-sm text-balance text-muted-foreground">
                        Fill in the form below to create your account
                    </p>
                    {
                        <p className="text-red-500 text-sm">
                            {error
                                ? error
                                : `Backend is on Render's free tier so request can delay for a few minutes`}
                        </p>
                    }
                </div>
                <Field>
                    <FieldLabel htmlFor="name">Full Name</FieldLabel>
                    <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        required
                        className="bg-background"
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                    />
                    {nameError && <p className="text-sm text-red-500">{nameError}</p>}
                </Field>
                <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        className="bg-background"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                    />
                    {emailError && <p className="text-sm text-red-500">{emailError}</p>}
                    <FieldDescription>
                        We&apos;ll use this to contact you. We will not share your email with anyone
                        else.
                    </FieldDescription>
                </Field>
                <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                        id="password"
                        type="password"
                        required
                        className="bg-background"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                    />
                    {passwordError && <p className="text-sm text-red-500">{passwordError}</p>}
                    <FieldDescription>Must be at least 8 characters long.</FieldDescription>
                </Field>
                <Field>
                    <Button type="submit" disabled={loading}>
                        Create Account
                    </Button>
                </Field>
                <Field>
                    <FieldDescription className="px-6 text-center">
                        Already have an account? <a href="/login">Sign in</a>
                    </FieldDescription>
                </Field>
            </FieldGroup>
        </form>
    );
}
