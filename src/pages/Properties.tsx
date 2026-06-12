import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { InvestmentCard, InvestmentProperty } from '../components/ui/InvestmentCard';
import { Button } from '../components/ui/Button';

export default function Properties() {
  const navigate = useNavigate();
  
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['properties'],
    queryFn: fetchProperties,
  });

  return (
    <div className="bg-gray-900 min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Investment Properties</h1>
          <p className="text-gray-400">
            Browse available tokenized real estate opportunities
          </p>
        </div>

        {isLoading ? <LoadingState /> : null}
        {isError ? <ErrorState refetch={refetch} /> : null}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <InvestmentCard
                  property={property}
                  onInvest={(id) => navigate(`/property/${id}`)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const LoadingState = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="bg-gray-800 rounded-xl border border-gray-700 h-96 animate-pulse" />
    ))}
  </div>
  )
}

const ErrorState = ({ refetch }: { refetch: () => void }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-12 text-center border border-gray-700">
      <h3 className="text-xl font-semibold text-white mb-2">
        Couldn’t load properties
      </h3>
      <p className="text-gray-400 mb-6">
        Make sure the API server is running on port 5025.
      </p>
      <Button variant="outline" onClick={() => refetch()}>
        Try Again
      </Button>
  </div>
  )
}

const fetchPropertiesUrl = '/api/properties';

async function fetchProperties(): Promise<InvestmentProperty[]> {
  const { data } = await axios.get<InvestmentProperty[]>(fetchPropertiesUrl);
  return data;
}