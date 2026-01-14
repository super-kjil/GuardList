import { Permission, Role } from '@/types';
import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import RoleController from '@/actions/App/Http/Controllers/RoleController';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface RoleFormDialogProps {
    mode: 'create' | 'edit';
    role?: Role;
    permissions: Permission[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function RoleFormDialog({ mode, role, permissions, open, onOpenChange }: RoleFormDialogProps) {
    const isEdit = mode === 'edit';

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{isEdit ? 'Edit Role' : 'Create Role'}</DialogTitle>
                    <DialogDescription>
                        {isEdit ? 'Update the role details below.' : 'Fill in the details to create a new role.'}
                    </DialogDescription>
                </DialogHeader>

                <Form
                    {...(isEdit && role ? RoleController.update.form(role) : RoleController.store.form())}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                    onSuccess={() => {
                        toast.success(isEdit ? 'Role updated successfully!' : 'Role created successfully!');
                        onOpenChange(false);
                    }}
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
                                        placeholder="Role name"
                                        defaultValue={role?.name}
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
                                        defaultValue={role?.guard_name || 'web'}
                                    />
                                    <InputError message={errors.guard_name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="permissions">Permissions</Label>
                                    <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto p-2 border rounded-md">
                                        {permissions.map((permission) => (
                                            <div key={permission.id} className="flex items-center gap-2">
                                                <Checkbox
                                                    id={`permission-${permission.name}`}
                                                    name="permissions[]"
                                                    value={permission.name}
                                                    defaultChecked={role?.permissions?.some((rolePermission) => rolePermission.name === permission.name)}
                                                />
                                                <Label
                                                    htmlFor={`permission-${permission.name}`}
                                                    className="font-normal cursor-pointer"
                                                >
                                                    {permission.name}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => onOpenChange(false)}
                                        disabled={processing}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        tabIndex={3}
                                        disabled={processing}
                                    >
                                        {processing && <Spinner />}
                                        {isEdit ? 'Update Role' : 'Create Role'}
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
