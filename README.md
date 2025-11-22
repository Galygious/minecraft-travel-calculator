# Minecraft Elytra Travel Calculator

A web-based calculator for planning Minecraft elytra travel routes, calculating distances, required resources, and managing flight timers.

## Features

- **Distance Calculation**: Calculate horizontal and 3D distances between two coordinates
- **Height Planning**: Determine the required height for ideal gliding (9:1 ratio)
- **Resource Calculator**: Calculate elytras and rockets needed for your journey
- **Durability Tracking**: See durability usage for both Unbreaking III and regular elytras
- **Flight Timer**: Track your flight time with alerts for elytra swaps
- **Elytra Management**: Timer alerts remind you when to swap elytras

## How to Use

1. Enter your starting coordinates (X, Y, Z)
2. Enter your destination coordinates (X, Y, Z)
3. Click "Calculate Travel" to see:
   - Total distance
   - Required height for gliding
   - Flight time
   - Elytra durability usage
   - Resources needed (elytras and rockets)
4. Use the Flight Timer to manage your journey:
   - Start the timer when you begin flying
   - Click "Swap Elytra" when you equip a new elytra
   - Get alerts when it's time to swap

## Technical Details

- **Glide Ratio**: 100 blocks up = 900 blocks forward (9:1)
- **Glide Speed**: 1,250 blocks per minute
- **Unbreaking III Elytra**: 28.8 minutes / 35,000 blocks
- **Regular Elytra**: 7.2 minutes / 8,700 blocks
- **Rockets**: 20 rockets per 1,000 blocks of height

## Coordinate System

- **North**: Negative Z values
- **South**: Positive Z values
- **East**: Positive X values
- **West**: Negative X values

## License

Free to use for personal and educational purposes.

