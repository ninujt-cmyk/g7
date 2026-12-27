'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, MapPin, Users, Clock, ArrowRight } from 'lucide-react';
import { Event } from '@/types';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
  variant?: 'grid' | 'list' | 'featured';
}

export default function EventCard({ event, variant = 'grid' }: EventCardProps) {
  const isGrid = variant === 'grid';
  const isFeatured = variant === 'featured';
  const eventTypeLabel = event.type.replace(/-/g, ' ');

  return (
    <div
      className={`group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
        isFeatured ? 'md:col-span-2 lg:col-span-3' : ''
      } ${isGrid ? 'h-full flex flex-col' : 'flex flex-col md:flex-row'}`}
    >
      {/* Visual Header */}
      <div
        className={`relative overflow-hidden bg-g7-emerald/10 flex items-center justify-center ${
          isGrid ? 'h-64' : isFeatured ? 'h-80' : 'h-48 md:h-auto md:w-1/3'
        }`}
      >
        <MapPin className="w-12 h-12 text-g7-emerald/30" />

        {/* Type Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-g7-gold text-white text-sm font-medium rounded-full capitalize">
            {eventTypeLabel}
          </span>
        </div>

        {/* Date Badge */}
        {event.date && (
          <div className="absolute top-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 text-center shadow-lg">
              <div className="text-g7-gold text-xs font-semibold uppercase">
                {format(new Date(event.date), 'MMM')}
              </div>
              <div className="text-2xl font-bold text-g7-charcoal">
                {format(new Date(event.date), 'dd')}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <h3
          className={`font-serif text-2xl md:text-3xl text-g7-charcoal mb-2 group-hover:text-g7-gold transition-colors ${
            isFeatured ? 'text-3xl md:text-4xl' : ''
          }`}
        >
          {event.name}
        </h3>

        <p className="text-g7-emerald/80 mb-4 text-sm uppercase tracking-wider font-medium">
          {eventTypeLabel}
        </p>

        <p className={`text-gray-600 mb-4 ${isFeatured ? 'line-clamp-3' : 'line-clamp-2'}`}>
          {event.description}
        </p>

        {/* Event Details */}
        <div className={`space-y-2 mb-6 ${isGrid ? 'flex-grow' : ''}`}>
          {event.date && (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2 text-g7-gold" />
              <span>{format(new Date(event.date), 'MMMM dd, yyyy')}</span>
            </div>
          )}

          {event.venueName && (
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2 text-g7-gold" />
              <span>{event.venueName}</span>
            </div>
          )}

          {event.startTime && (
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2 text-g7-gold" />
              <span>
                {event.startTime}
                {event.endTime && ` - ${event.endTime}`}
              </span>
            </div>
          )}

          {event.expectedGuests > 0 && (
            <div className="flex items-center text-sm text-gray-600">
              <Users className="w-4 h-4 mr-2 text-g7-gold" />
              <span>Expected Guests: {event.expectedGuests}</span>
            </div>
          )}
        </div>

        {/* Estimated Budget */}
        {event.estimatedBudget && (
          <div className="mb-6">
            <span className="text-g7-gold text-lg font-semibold">
              {event.currency || 'INR'} {event.estimatedBudget.toLocaleString()}
            </span>
          </div>
        )}

        {/* CTA Button */}
        <div className="flex items-center justify-between mt-auto">
          <Link
            href={`/events/${event.id}`}
            className="inline-flex items-center text-g7-charcoal font-medium group-hover:text-g7-gold transition-colors"
          >
            View Details
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>

          {event.status === 'confirmed' && (
            <span className="text-sm text-green-600 font-medium">Confirmed</span>
          )}
        </div>
      </div>
    </div>
  );
}
