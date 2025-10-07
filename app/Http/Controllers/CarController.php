<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class CarController extends Controller
{
    // List cars with pagination, search, sort
    public function index(Request $request)
    {
        $query = Car::query();

        // Search by make/model
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function($q) use ($search) {
                $q->where('make', 'like', "%$search%")
                  ->orWhere('model', 'like', "%$search%");
            });
        }

        // Sort by price/year
        if ($request->filled('sort')) {
            $sort = $request->input('sort');
            $direction = $request->input('direction', 'asc');
            if (in_array($sort, ['price', 'year'])) {
                $query->orderBy($sort, $direction);
            }
        }

        $cars = $query->paginate(10);
        return Inertia::render('CarList', [
            'cars' => $cars,
            'filters' => $request->only(['search', 'sort', 'direction'])
        ]);
    }

    // Show create form
    public function create()
    {
        return Inertia::render('CarCreate');
    }

    // Store new car
    public function store(Request $request)
    {
        $validated = $request->validate([
            'make'  => 'required | string',
            'model' => 'required | string',
            'year'  => 'required | integer | min:1',
            'price' => 'required | numeric | min:1',
            'color' => 'required | string',
            'description' => 'nullable | string',
        ]);
        Car::create($validated);
        return Redirect::route('cars.index')->with('success', 'Car added!');
    }

    // Show car detail
    public function show(Car $car)
    {
        return Inertia::render('CarDetail', [
            'car' => $car
        ]);
    }

    // Show edit form
    public function edit(Car $car)
    {
        return Inertia::render('CarEdit', [
            'car' => $car
        ]);
    }

    // Update car
    public function update(Request $request, Car $car)
    {
        $validated = $request->validate([
            'make' => 'required|string',
            'model' => 'required|string',
            'year' => 'required|integer|min:1',
            'price' => 'required|numeric|min:1',
            'color' => 'required|string',
            'description' => 'nullable|string',
        ]);
        $car->update($validated);
        return Redirect::route('cars.index')->with('success', 'Car updated!');
    }

    // Delete car (with confirm)
    public function destroy(Car $car)
    {
        $car->delete();
        return Redirect::route('cars.index')->with('success', 'Car deleted!');
    }
}
