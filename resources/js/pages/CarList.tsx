import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import { Car, CarPagination } from '../types/car';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Skeleton } from '@/components/ui/skeleton';

interface CarListProps {
    cars: CarPagination;
    filters?: {
        search?: string;
        sort?: string;
        direction?: string;
    } | null | undefined;
}

export default function CarList({ cars, filters }: CarListProps) {
    const searchInit = (filters && typeof filters.search === 'string') ? filters.search : '';
    const sortInit = (filters && typeof filters.sort === 'string') ? filters.sort : '';
    const directionInit = (filters && typeof filters.direction === 'string') ? filters.direction : 'asc';

    const [search, setSearch] = useState<string>(searchInit);
    const [sort, setSort] = useState<string>(sortInit);
    const [direction, setDirection] = useState<string>(directionInit);
    const [loading, setLoading] = useState(false);

    const handleFilter = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        Inertia.get('/cars', { search, sort, direction }, {
            onFinish: () => setLoading(false)
        });
    };

    return (
        <div className="max-w-6xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Danh sách xe</h1>
            <form onSubmit={handleFilter} className="flex flex-col sm:flex-row gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Tìm kiếm hãng hoặc model..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Tìm kiếm"
                />
                <Select value={sort} onValueChange={setSort}>
                    <SelectTrigger className="border border-gray-300 px-4 py-2 rounded-lg w-full sm:w-40" aria-label="Sort by">
                        <SelectValue placeholder="Sắp xếp theo" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="price">Giá</SelectItem>
                        <SelectItem value="year">Năm sản xuất</SelectItem>
                    </SelectContent>
                </Select>
                <Select value={direction} onValueChange={setDirection}>
                    <SelectTrigger className="border border-gray-300 px-4 py-2 rounded-lg w-full sm:w-32" aria-label="Sort direction">
                        <SelectValue placeholder="Hướng" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="asc">Tăng dần</SelectItem>
                        <SelectItem value="desc">Giảm dần</SelectItem>
                    </SelectContent>
                </Select>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                    Lọc
                </Button>
            </form>
            {loading && <Skeleton className="h-10 w-full mb-6 rounded-lg" />}
            <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 rounded-lg">
                    <thead>
                        <tr className="bg-gray-50 text-gray-700 text-left">
                            <th className="px-6 py-4 font-semibold">Hãng</th>
                            <th className="px-6 py-4 font-semibold">Model</th>
                            <th className="px-6 py-4 font-semibold">Năm</th>
                            <th className="px-6 py-4 font-semibold">Giá</th>
                            <th className="px-6 py-4 font-semibold">Màu sắc</th>
                            <th className="px-6 py-4 font-semibold">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cars.data.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-6 text-gray-500">Không có xe nào phù hợp.</td>
                            </tr>
                        ) : (
                            cars.data.map((car: Car) => (
                                <tr key={car.id} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">{car.make}</td>
                                    <td className="px-6 py-4">{car.model}</td>
                                    <td className="px-6 py-4">{car.year}</td>
                                    <td className="px-6 py-4">{car.price}</td>
                                    <td className="px-6 py-4">{car.color}</td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <a href={`/cars/${car.id}`} className="text-blue-600 hover:underline">Chi tiết</a>
                                            </TooltipTrigger>
                                            <TooltipContent>Chi tiết xe</TooltipContent>
                                        </Tooltip>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <a href={`/cars/${car.id}/edit`} className="text-green-600 hover:underline">Chỉnh sửa</a>
                                            </TooltipTrigger>
                                            <TooltipContent>Chỉnh sửa xe</TooltipContent>
                                        </Tooltip>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {/* Pagination */}
            <div className="flex gap-2 mt-6 justify-center">
                {cars.links && cars.links.map((link, idx) => (
                    <Button
                        key={idx}
                        asChild
                        variant={link.active ? 'default' : 'secondary'}
                        size="sm"
                        className={link.active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}
                    >
                        <a
                            href={link.url || '#'}
                            title={link.label}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className="px-3 py-1"
                        />
                    </Button>
                ))}
            </div>
        </div>
    );
}