import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface CarCreateProps {
    errors?: Record<string, string>;
}

const fields = ['make', 'model', 'year', 'price', 'color'] as const;

type FormState = {
    make: string;
    model: string;
    year: string;
    price: string;
    color: string;
    description: string;
};

export default function CarCreate({ errors = {} }: CarCreateProps) {
    const [form, setForm] = useState<FormState>({
        make: '',
        model: '',
        year: '',
        price: '',
        color: '',
        description: ''
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        Inertia.post('/cars', form, {
            onSuccess: () => {
                setForm({ make: '', model: '', year: '', price: '', color: '', description: '' });
                window.location.href = '/cars';
            },
            onFinish: () => setSubmitting(false)
        });
    };

    const handleReset = () => {
        setForm({ make: '', model: '', year: '', price: '', color: '', description: '' });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-8 border border-gray-200">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Thêm xe mới</h1>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-5">
                        {fields.map((field) => (
                            <div key={field} className="space-y-2">
                                <Label 
                                    className="text-sm font-medium text-gray-700" 
                                    htmlFor={field}
                                >
                                    {field === 'make' ? 'Hãng xe' : 
                                     field === 'model' ? 'Mẫu xe' : 
                                     field === 'year' ? 'Năm sản xuất' : 
                                     field === 'price' ? 'Giá' : 'Màu sắc'}
                                </Label>
                                <Input
                                    type={field === 'year' || field === 'price' ? 'number' : 'text'}
                                    name={field}
                                    id={field}
                                    value={form[field]}
                                    onChange={handleChange}
                                    placeholder={`Nhập ${field === 'make' ? 'hãng xe' : 
                                                  field === 'model' ? 'mẫu xe' : 
                                                  field === 'year' ? 'năm sản xuất' : 
                                                  field === 'price' ? 'giá' : 'màu sắc'}`}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                />
                                {errors[field] && (
                                    <div className="text-red-500 text-xs mt-1">{errors[field]}</div>
                                )}
                            </div>
                        ))}
                        <div className="space-y-2">
                            <Label 
                                className="text-sm font-medium text-gray-700" 
                                htmlFor="description"
                            >
                                Mô tả
                            </Label>
                            <Textarea
                                name="description"
                                id="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Nhập mô tả chi tiết về xe..."
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                rows={5}
                            />
                            {errors.description && (
                                <div className="text-red-500 text-xs mt-1">{errors.description}</div>
                            )}
                        </div>
                    </div>
                    <div className="flex justify-end gap-4">
                        <Button 
                            type="button" 
                            variant="secondary" 
                            onClick={handleReset}
                            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition duration-200"
                        >
                            Đặt lại
                        </Button>
                        <Button 
                            type="submit" 
                            disabled={submitting}
                            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 disabled:bg-blue-400"
                        >
                            {submitting ? 'Đang thêm...' : 'Thêm xe'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}