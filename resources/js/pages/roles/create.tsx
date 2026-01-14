import AppLayout from '@/layouts/app-layout';
import { Permission, type BreadcrumbItem } from '@/types';
import { Form, Head, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { create, index } from '@/routes/roles';
import RoleController from '@/actions/App/Http/Controllers/RoleController';
import { Checkbox } from '@/components/ui/checkbox';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles',
        href: index().url,
    },
    {
        title: 'Create',
        href: create().url,
    }
];

export default function RoleCreate({permissions}: {permissions: Permission[]}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create User" />
            <div className="w-2xl mx-auto p-4 mt-6">
                <Form
                    {...RoleController.store.form()}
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
                                    />
                                    <InputError
                                        message={errors.name}
                                        className="mt-2"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="guard_name">Guard Name</Label>
                                    <Input
                                        id="guard_name"
                                        type="text"
                                        required
                                        tabIndex={2}
                                        autoComplete="guard_name"
                                        name="guard_name"
                                        placeholder="guard_name"
                                        defaultValue="web"
                                    />
                                    <InputError message={errors.guard_name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="permissions">Permissions</Label>
                                    {permissions.map((permission) => (
                                        <div key={permission.id} className="flex items-center gap-2">
                                            <Checkbox
                                                id={`permission-${permission.name}`}
                                                name="permissions[]"
                                                value={permission.name}
                                            />
                                            <Label htmlFor={`permission-${permission.name}`}>{permission.name}</Label>
                                        </div>
                                    ))}
                                </div>
                                <Button
                                    type="submit"
                                    className="mt-2 w-full"
                                    tabIndex={3}
                                    data-test="create-role-button"
                                >
                                    {processing && <Spinner />}
                                    Create Role
                                </Button>
                            </div>

                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
