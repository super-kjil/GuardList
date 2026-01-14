import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'List',
        href: '/app-list',
    },
];

export default function List() {
    // Form for List 1
    const {
        data: data1,
        setData: setData1,
        post: post1,
        processing: processing1,
        errors: errors1,
        reset: reset1
    } = useForm({
        text: '',
    });

    // Form for List 2
    const {
        data: data2,
        setData: setData2,
        post: post2,
        processing: processing2,
        errors: errors2,
        reset: reset2
    } = useForm({
        text2: '',
    });

    const submit1: FormEventHandler = (e) => {
        e.preventDefault();
        post1('/app-list', {
            onSuccess: () => {
                reset1();
                toast.success('Text added to List 1 successfully');
            },
        });
    };

    const submit2: FormEventHandler = (e) => {
        e.preventDefault();
        post2('/app-list', {
            onSuccess: () => {
                reset2();
                toast.success('Text added to List 2 successfully');
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="List" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-md mt-10 space-y-6">

                    <Card>
                        <CardHeader>
                            <CardTitle>List 1</CardTitle>
                            <CardDescription>
                                Add text to public/list/List.txt
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit1} className="space-y-4">
                                <FieldSet>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel htmlFor="text">
                                                Text
                                            </FieldLabel>
                                            <Textarea
                                                id="text"
                                                placeholder="Add any additional comments"
                                                className="resize-none"
                                                value={data1.text}
                                                onChange={(e) => setData1('text', e.target.value)}
                                                // placeholder="Type something..."
                                                disabled={processing1}
                                            />
                                            {errors1.text && (
                                                <p className="text-sm font-medium text-destructive">
                                                    {errors1.text}
                                                </p>
                                            )}
                                        </Field>
                                    </FieldGroup>
                                </FieldSet>
                                <Button type="submit" disabled={processing1 || data1.text.length == 0} className="w-full">
                                    {processing1 ? 'Saving...' : 'Submit to List 1'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>List 2</CardTitle>
                            <CardDescription>
                                Add text to public/list/list2.txt
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit2} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="text2">Text Content for List 2</Label>
                                    <Input
                                        id="text2"
                                        value={data2.text2}
                                        onChange={(e) => setData2('text2', e.target.value)}
                                        placeholder="Type something for list 2..."
                                        disabled={processing2}
                                    />
                                    {errors2.text2 && (
                                        <p className="text-sm font-medium text-destructive">
                                            {errors2.text2}
                                        </p>
                                    )}
                                </div>
                                <Button type="submit" disabled={processing2 || data2.text2.length == 0} className="w-full">
                                    {processing2 ? 'Saving...' : 'Submit to List 2'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
