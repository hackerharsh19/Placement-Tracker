import React from 'react';
import { Building2, MapPin, Calendar, DollarSign, Trash2 } from 'lucide-react';
import { Company } from '../types';

interface CompanyCardProps {
  company: Company;
  onApply?: (company: Company) => void;
  onDelete?: (id: number) => void;
  showActions?: boolean;
  showDeleteAction?: boolean;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ 
  company, 
  onApply, 
  onDelete, 
  showActions = true,
  showDeleteAction = false 
}) => {
  const isDeadlinePassed = new Date(company.deadline) < new Date();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{company.name}</h3>
              <p className="text-gray-600 font-medium">{company.role}</p>
            </div>
          </div>
          {showDeleteAction && onDelete && (
            <button
              onClick={() => onDelete(company.id)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <DollarSign className="w-4 h-4" />
            <span className="font-medium">{company.ctc}</span>
          </div>
          {company.location && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{company.location}</span>
            </div>
          )}
          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="w-4 h-4" />
            <span className={`font-medium ${isDeadlinePassed ? 'text-red-600' : 'text-gray-600'}`}>
              Deadline: {new Date(company.deadline).toLocaleDateString()}
            </span>
          </div>
        </div>

        {company.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{company.description}</p>
        )}

        {company.requirements && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Requirements</p>
            <p className="text-sm text-gray-600 line-clamp-2">{company.requirements}</p>
          </div>
        )}

        {showActions && onApply && (
          <button
            onClick={() => onApply(company)}
            disabled={isDeadlinePassed}
            className={`w-full py-2.5 px-4 rounded-lg font-medium transition-colors ${
              isDeadlinePassed
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isDeadlinePassed ? 'Deadline Passed' : 'Apply Now'}
          </button>
        )}
      </div>
    </div>
  );
};

export default CompanyCard;