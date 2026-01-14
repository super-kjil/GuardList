import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { create, index } from '@/routes/tasks';
import TaskController from '@/actions/App/Http/Controllers/TaskController';
import { Checkbox } from '@/components/ui/checkbox';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tasks',
        href: index().url,
    },
    {
        title: 'Create',
        href: create().url,
    }
];

export default function TaskCreate() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create User" />
            <div className="w-2xl mx-auto p-4 mt-6">
                <Form
                    {...TaskController.store.form()}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        id="title"
                                        type="text"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="title"
                                        name="title"
                                        placeholder="Title"
                                    />
                                    <InputError
                                        message={errors.title}
                                        className="mt-2"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Input
                                        id="description"
                                        type="text"
                                        required
                                        tabIndex={2}
                                        autoComplete="description"
                                        name="description"
                                        placeholder="description"
                                    />
                                    <InputError message={errors.description} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">Priority</Label>
                                    <Input
                                        id="priority"
                                        type="text"
                                        required
                                        tabIndex={2}
                                        autoComplete="priority"
                                        name="priority"
                                        placeholder="priority"
                                    />
                                    <InputError message={errors.priority} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="is_completed">Is Completed</Label>
                                    <Checkbox
                                        id="is_completed"
                                        name="is_completed"
                                    />
                                    <InputError message={errors.is_completed} />
                                </div>
                                <Button
                                    type="submit"
                                    className="mt-2 w-full"
                                    tabIndex={3}
                                    data-test="create-permission-button"
                                >
                                    {processing && <Spinner />}
                                    Create Permission
                                </Button>
                            </div>

                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
