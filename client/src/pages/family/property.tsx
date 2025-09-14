
import { useState } from 'react';
import { Plus, Home, MapPin, DollarSign, Calendar, FileText, Settings } from 'lucide-react';

export default function PropertyPage() {
  const [properties] = useState([
    {
      id: 1,
      name: 'Primary Residence',
      address: '123 Main Street, Anytown, ST 12345',
      type: 'Primary Home',
      purchaseDate: '2020-05-15',
      purchasePrice: 450000,
      currentValue: 520000,
      mortgage: {
        balance: 320000,
        monthlyPayment: 2100,
        interestRate: 3.25
      },
      documents: ['Deed', 'Insurance Policy', 'Property Tax Records']
    },
    {
      id: 2,
      name: 'Vacation Cabin',
      address: '456 Lake View Drive, Mountain Town, ST 67890',
      type: 'Vacation Home',
      purchaseDate: '2018-08-22',
      purchasePrice: 280000,
      currentValue: 340000,
      mortgage: {
        balance: 180000,
        monthlyPayment: 1400,
        interestRate: 3.75
      },
      documents: ['Deed', 'Insurance Policy', 'HOA Documents']
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const totalValue = properties.reduce((sum, property) => sum + property.currentValue, 0);
  const totalMortgage = properties.reduce((sum, property) => sum + property.mortgage.balance, 0);
  const totalEquity = totalValue - totalMortgage;

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Property Management</h1>
            <p className="text-gray-600 mt-1">Manage your family's real estate properties and related documents</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Property</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Properties</h3>
                <p className="text-2xl font-bold text-gray-900">{properties.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Total Value</h3>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalValue)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Total Mortgage</h3>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalMortgage)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Total Equity</h3>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalEquity)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Properties List */}
        <div className="space-y-6">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{property.name}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{property.address}</span>
                    </div>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {property.type}
                    </span>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {/* Purchase Information */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Purchase Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Purchase Date:</span>
                        <span className="font-medium">{formatDate(property.purchaseDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Purchase Price:</span>
                        <span className="font-medium">{formatCurrency(property.purchasePrice)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Value:</span>
                        <span className="font-medium text-green-600">{formatCurrency(property.currentValue)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Mortgage Information */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Mortgage Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Balance:</span>
                        <span className="font-medium">{formatCurrency(property.mortgage.balance)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Payment:</span>
                        <span className="font-medium">{formatCurrency(property.mortgage.monthlyPayment)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Interest Rate:</span>
                        <span className="font-medium">{property.mortgage.interestRate}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Equity & Documents */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Equity & Documents</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Equity:</span>
                        <span className="font-medium text-green-600">
                          {formatCurrency(property.currentValue - property.mortgage.balance)}
                        </span>
                      </div>
                      <div className="mt-3">
                        <span className="text-gray-600 text-sm">Documents:</span>
                        <div className="mt-2 space-y-1">
                          {property.documents.map((doc, index) => (
                            <div key={index} className="flex items-center text-sm">
                              <FileText className="w-3 h-3 mr-2 text-gray-400" />
                              <span>{doc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4 border-t border-gray-200">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                    <FileText className="w-4 h-4" />
                    <span>View Documents</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                    <Calendar className="w-4 h-4" />
                    <span>Payment Schedule</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors">
                    <DollarSign className="w-4 h-4" />
                    <span>Update Value</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {properties.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Properties Added</h3>
            <p className="text-gray-600 mb-6">Start by adding your first property to track its value and documents.</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Add Your First Property
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
