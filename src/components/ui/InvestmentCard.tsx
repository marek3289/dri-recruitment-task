import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, TrendingUpIcon } from 'lucide-react';
import { Button } from './Button';

export type InvestmentProperty = {
  id: string;
  name: string;
  location: string;
  price: number;
  image: string;
  annualYield: number;
};

type Props = {
  property: InvestmentProperty;
  onInvest?: (id: string) => void;
};

export function InvestmentCard({ property, onInvest }: Props) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 flex flex-col"
    >
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-56 object-cover"
      />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-white mb-3 line-clamp-1">
          {property.name}
        </h3>

        <div className="flex items-center text-gray-400 mb-4">
          <MapPinIcon size={16} className="mr-2 flex-shrink-0" />
          <span className="text-sm truncate">{property.location}</span>
        </div>

        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-gray-400">Price</p>
            <p className="text-lg font-semibold text-white">
              ${property.price.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Annual Yield</p>
            <p className="flex items-center justify-end text-lg font-semibold text-emerald-400">
              <TrendingUpIcon size={16} className="mr-1.5" />
              {property.annualYield}%
            </p>
          </div>
        </div>

        <div className="mt-auto pt-2">
          {onInvest ? (
            <Button fullWidth onClick={() => onInvest(property.id)}>
              Invest Now
            </Button>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
