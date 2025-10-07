import React from 'react';
import { Car } from '../types/car';
import { Inertia } from '@inertiajs/inertia';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface CarDetailProps {
    car: Car;
}

export default function CarDetail({ car }: CarDetailProps) {
    const handleDelete = () => {
        if (window.confirm('Bạn có chắc muốn xóa xe này?')) {
            Inertia.delete(`/cars/${car.id}`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-8 border border-gray-200">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Chi tiết xe</h1>
                <div className="space-y-4">
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-sm font-medium text-gray-700">Hãng xe</span>
                        <span className="text-gray-900">{car.make || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-sm font-medium text-gray-700">Mẫu xe</span>
                        <span className="text-gray-900">{car.model || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-sm font-medium text-gray-700">Năm sản xuất</span>
                        <span className="text-gray-900">{car.year || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-sm font-medium text-gray-700">Giá</span>
                        <span className="text-gray-900">{car.price ? `${car.price.toLocaleString()} VNĐ` : 'N/A'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-sm font-medium text-gray-700">Màu sắc</span>
                        <span className="text-gray-900">{car.color || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col border-b border-gray-200 pb-2">
                        <span className="text-sm font-medium text-gray-700">Mô tả</span>
                        <span className="text-gray-900 mt-1">{car.description || 'Không có mô tả'}</span>
                    </div>
                </div>
                <div className="mt-6 flex justify-end gap-4">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button 
                                asChild 
                                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                            >
                                <a href={`/cars/${car.id}/edit`}>Chỉnh sửa</a>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Chỉnh sửa xe</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button 
                                variant="destructive" 
                                onClick={handleDelete}
                                className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200"
                            >
                                Xóa
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Xóa xe</TooltipContent>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
}