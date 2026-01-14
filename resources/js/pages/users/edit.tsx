import AppLayout from '@/layouts/app-layout';
import { edit, index } from '@/routes/users';
import UserController from '@/actions/App/Http/Controllers/UserController';
import { Role, User, type BreadcrumbItem } from '@/types';
import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Checkbox } from '@/components/ui/checkbox';



export default function UserEdit({ user, roles }: { user: User, roles: Role[] }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Users',
            href: index().url,
        },
        {
            title: 'Edit',
            href: edit(user).url,
        }
    ];
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit User" />
            <div className="w-2xl mx-auto p-4 mt-6">
                <Form
                    {...UserController.update.form(user)}
                    resetOnSuccess={['password']}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="name"
                                        name="name"
                                        placeholder="Full name"
                                        defaultValue={user.name}
                                    />
                                    <InputError
                                        message={errors.name}
                                        className="mt-2"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        tabIndex={2}
                                        autoComplete="email"
                                        name="email"
                                        placeholder="email@example.com"
                                        defaultValue={user.email}
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        // required
                                        tabIndex={3}
                                        autoComplete="new-password"
                                        name="password"
                                        placeholder="Password"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="roles">Roles</Label>
                                    {roles.map((role) => (
                                        <div key={role.id} className="flex items-center gap-2">
                                            <Checkbox
                                                id={`role-${role.name}`}
                                                name="roles[]"
                                                value={role.name}
                                                // defaultValue={role.name}
                                                defaultChecked={user.roles?.some((userRole) => userRole.name === role.name)}
                                            />
                                            <Label htmlFor={`role-${role.name}`}>{role.name}</Label>
                                        </div>
                                    ))}
                                </div>

                                <Button
                                    type="submit"
                                    className="mt-2 w-full"
                                    tabIndex={4}
                                    data-test="register-user-button"
                                >
                                    {processing && <Spinner />}
                                    Update User
                                </Button>
                            </div>

                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
