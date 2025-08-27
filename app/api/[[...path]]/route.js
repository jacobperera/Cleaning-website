import { NextRequest, NextResponse } from 'next/server';
import { MongoClient, ObjectId } from 'mongodb';
import { z } from 'zod';

let client;
let db;

// Initialize MongoDB connection
async function connectToDatabase() {
  if (!client) {
    const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017';
    const dbName = process.env.DB_NAME || 'sparkle_shine_cleaning';
    
    client = new MongoClient(mongoUrl);
    await client.connect();
    db = client.db(dbName);
    console.log('Connected to MongoDB:', mongoUrl);
  }
  return db;
}

// Validation schemas
const BookingSchema = z.object({
  service: z.string().min(1, 'Service is required'),
  customerName: z.string().min(1, 'Customer name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(1, 'Phone is required'),
  address: z.string().min(1, 'Address is required'),
  date: z.string().min(1, 'Date is required'),
  timeSlot: z.string().min(1, 'Time slot is required'),
  bedrooms: z.string().optional(),
  bathrooms: z.string().optional(),
  notes: z.string().optional(),
  estimatedPrice: z.number().min(0, 'Estimated price must be positive'),
  status: z.string().default('pending'),
});

const ContactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  subject: z.string().min(1, 'Subject is required'),
});

const QuoteRequestSchema = z.object({
  service: z.string().min(1, 'Service is required'),
  bedrooms: z.string().optional(),
  bathrooms: z.string().optional(),
  squareMeters: z.string().optional(),
  frequency: z.string().optional(),
  additionalServices: z.array(z.string()).optional(),
});

// Helper function to generate booking ID
function generateBookingId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `BK${timestamp}${random}`.toUpperCase();
}

// Helper function to calculate pricing
function calculatePrice(service, bedrooms = 0, bathrooms = 0, additionalServices = []) {
  let basePrice = 0;
  const bedroomCount = parseInt(bedrooms) || 0;
  const bathroomCount = parseInt(bathrooms) || 0;

  switch (service) {
    case 'office-cleaning':
      basePrice = 45 * 3; // 3 hours minimum
      break;
    case 'end-of-lease':
      basePrice = 299 + (bedroomCount * 50) + (bathroomCount * 30);
      break;
    case 'steam-cleaning':
      basePrice = 89 * Math.max(bedroomCount + 1, 1); // bedrooms + living room, minimum 1 room
      break;
    case 'general-cleaning':
      basePrice = 35 * 3; // 3 hours minimum
      break;
    default:
      basePrice = 100; // default price
  }

  // Add additional services
  additionalServices?.forEach(addon => {
    switch (addon) {
      case 'oven-cleaning':
        basePrice += 45;
        break;
      case 'fridge-cleaning':
        basePrice += 35;
        break;
      case 'window-cleaning':
        basePrice += 60;
        break;
      case 'carpet-steam':
        basePrice += 75;
        break;
    }
  });

  return Math.round(basePrice);
}

// Error handler
function handleError(error, context = 'API') {
  console.error(`${context} Error:`, error);
  
  if (error instanceof z.ZodError) {
    return NextResponse.json(
      { 
        success: false, 
        message: 'Validation error', 
        errors: error.errors 
      },
      { status: 400 }
    );
  }
  
  return NextResponse.json(
    { 
      success: false, 
      message: error.message || 'Internal server error' 
    },
    { status: 500 }
  );
}

// GET handler
export async function GET(request, { params }) {
  try {
    const db = await connectToDatabase();
    const url = new URL(request.url);
    const pathParts = params.path || [];
    const searchParams = url.searchParams;

    // Health check
    if (pathParts.length === 0 || pathParts[0] === 'health') {
      return NextResponse.json({ 
        success: true, 
        message: 'Sparkle & Shine API is running',
        timestamp: new Date().toISOString()
      });
    }

    // Get bookings
    if (pathParts[0] === 'bookings') {
      const bookings = await db.collection('bookings')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      
      return NextResponse.json({
        success: true,
        data: bookings,
        count: bookings.length
      });
    }

    // Get specific booking
    if (pathParts[0] === 'bookings' && pathParts[1]) {
      const bookingId = pathParts[1];
      const booking = await db.collection('bookings').findOne({ bookingId });
      
      if (!booking) {
        return NextResponse.json(
          { success: false, message: 'Booking not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({
        success: true,
        data: booking
      });
    }

    // Get contacts
    if (pathParts[0] === 'contacts') {
      const contacts = await db.collection('contacts')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      
      return NextResponse.json({
        success: true,
        data: contacts,
        count: contacts.length
      });
    }

    // Get quotes
    if (pathParts[0] === 'quotes') {
      const quotes = await db.collection('quotes')
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      
      return NextResponse.json({
        success: true,
        data: quotes,
        count: quotes.length
      });
    }

    // Service areas
    if (pathParts[0] === 'service-areas') {
      const serviceAreas = [
        'Bondi', 'Surry Hills', 'Paddington', 'Darlinghurst', 'Potts Point',
        'Double Bay', 'Woollahra', 'Edgecliff', 'Kings Cross', 'Rushcutters Bay',
        'Elizabeth Bay', 'Darling Point', 'Bellevue Hill', 'Rose Bay', 'Vaucluse',
        'Watsons Bay', 'Dover Heights', 'Bronte', 'Tamarama', 'Clovelly'
      ];
      
      return NextResponse.json({
        success: true,
        data: serviceAreas
      });
    }

    // Available time slots
    if (pathParts[0] === 'time-slots') {
      const date = searchParams.get('date');
      // In a real app, you'd check availability against existing bookings
      const timeSlots = [
        { value: 'morning', label: 'Morning (8:00 AM - 12:00 PM)', available: true },
        { value: 'afternoon', label: 'Afternoon (12:00 PM - 5:00 PM)', available: true },
        { value: 'evening', label: 'Evening (5:00 PM - 8:00 PM)', available: true },
      ];
      
      return NextResponse.json({
        success: true,
        data: timeSlots,
        date: date
      });
    }

    return NextResponse.json(
      { success: false, message: 'Endpoint not found' },
      { status: 404 }
    );

  } catch (error) {
    return handleError(error, 'GET');
  }
}

// POST handler
export async function POST(request, { params }) {
  try {
    const db = await connectToDatabase();
    const body = await request.json();
    const pathParts = params.path || [];

    // Create booking
    if (pathParts[0] === 'bookings') {
      const validatedData = BookingSchema.parse(body);
      const bookingId = generateBookingId();
      
      const booking = {
        bookingId,
        ...validatedData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      const result = await db.collection('bookings').insertOne(booking);
      
      // Here you would also send confirmation emails
      // await sendBookingConfirmation(validatedData.email, booking);
      
      return NextResponse.json({
        success: true,
        message: 'Booking created successfully',
        data: {
          bookingId,
          id: result.insertedId
        }
      }, { status: 201 });
    }

    // Submit contact form
    if (pathParts[0] === 'contacts') {
      const validatedData = ContactFormSchema.parse(body);
      
      const contact = {
        ...validatedData,
        createdAt: new Date(),
        status: 'new'
      };
      
      const result = await db.collection('contacts').insertOne(contact);
      
      // Here you would send notification email to admin
      // await sendContactFormNotification('admin@sparkleshine.com', contact);
      
      return NextResponse.json({
        success: true,
        message: 'Contact form submitted successfully',
        data: {
          id: result.insertedId
        }
      }, { status: 201 });
    }

    // Generate quote
    if (pathParts[0] === 'quotes') {
      const validatedData = QuoteRequestSchema.parse(body);
      
      const estimatedPrice = calculatePrice(
        validatedData.service,
        validatedData.bedrooms,
        validatedData.bathrooms,
        validatedData.additionalServices
      );
      
      const quote = {
        ...validatedData,
        estimatedPrice,
        quoteId: `QT${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
      };
      
      const result = await db.collection('quotes').insertOne(quote);
      
      return NextResponse.json({
        success: true,
        message: 'Quote generated successfully',
        data: {
          estimatedPrice,
          quoteId: quote.quoteId,
          id: result.insertedId
        }
      }, { status: 201 });
    }

    return NextResponse.json(
      { success: false, message: 'Endpoint not found' },
      { status: 404 }
    );

  } catch (error) {
    return handleError(error, 'POST');
  }
}

// PUT handler
export async function PUT(request, { params }) {
  try {
    const db = await connectToDatabase();
    const body = await request.json();
    const pathParts = params.path || [];

    // Update booking
    if (pathParts[0] === 'bookings' && pathParts[1]) {
      const bookingId = pathParts[1];
      
      const updateData = {
        ...body,
        updatedAt: new Date()
      };
      
      const result = await db.collection('bookings').updateOne(
        { bookingId },
        { $set: updateData }
      );
      
      if (result.matchedCount === 0) {
        return NextResponse.json(
          { success: false, message: 'Booking not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({
        success: true,
        message: 'Booking updated successfully'
      });
    }

    return NextResponse.json(
      { success: false, message: 'Endpoint not found' },
      { status: 404 }
    );

  } catch (error) {
    return handleError(error, 'PUT');
  }
}

// DELETE handler
export async function DELETE(request, { params }) {
  try {
    const db = await connectToDatabase();
    const pathParts = params.path || [];

    // Delete booking
    if (pathParts[0] === 'bookings' && pathParts[1]) {
      const bookingId = pathParts[1];
      
      const result = await db.collection('bookings').deleteOne({ bookingId });
      
      if (result.deletedCount === 0) {
        return NextResponse.json(
          { success: false, message: 'Booking not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({
        success: true,
        message: 'Booking deleted successfully'
      });
    }

    return NextResponse.json(
      { success: false, message: 'Endpoint not found' },
      { status: 404 }
    );

  } catch (error) {
    return handleError(error, 'DELETE');
  }
}

// Handle other HTTP methods
export async function PATCH(request, { params }) {
  return NextResponse.json(
    { success: false, message: 'Method not allowed' },
    { status: 405 }
  );
}

export async function OPTIONS(request) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}