
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Shield, Users, ArrowRight, Star } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Modern Header */}
      <header className="bg-primary-500 backdrop-blur-md shadow-sm border-b border-primary-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  ExpertClaims
                </h1>
                <p className="text-xs text-white/80 font-medium">Insurance Claim Recovery</p>
              </div>
            </div>
            <Button 
              onClick={() => {
                console.log('Login button clicked');
                navigate('/login');
              }}
              className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
            >
              Login to Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Animated Elements */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 lg:py-32 text-center relative">
          {/* Floating Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-emerald-400/20 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
          </div>

          <div className="relative z-10 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-200/50 rounded-full mb-8 shadow-lg">
              <Star className="h-4 w-4 text-yellow-500 mr-2" />
              <span className="text-sm font-semibold text-gray-700">Trusted by 10,000+ clients</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-primary-500 to-emerald-500 bg-clip-text text-transparent">
                ExpertClaims
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-primary-600 mb-8">
              Experts in Insurance Claim Recovery
            </h2>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              We help recover your rejected insurance claims with expert analysis and legal escalation. 
              Our specialized team ensures you get the compensation you deserve through proven recovery strategies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => {
                  console.log('Get Started Today button clicked');
                  navigate('/login');
                }}
                size="lg"
                className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-semibold"
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={scrollToFeatures}
                className="border-2 border-gray-300 hover:border-primary-500 px-8 py-4 text-lg rounded-xl transition-all duration-300 font-semibold"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Modern Feature Cards */}
        <div id="features-section" className="grid md:grid-cols-3 gap-8 pb-20 animate-slide-up">
          <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 card-hover bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/10 to-emerald-600/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mb-6 shadow-lg">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert Review</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our specialists analyze your rejected claims with deep industry knowledge to identify strong recovery opportunities and strategic approaches.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 card-hover bg-gradient-to-br from-white to-primary-50/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-400/10 to-primary-600/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-6 shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Legal Escalation</h3>
                <p className="text-gray-600 leading-relaxed">
                  When standard appeals fail, we escalate to ombudsman and legal levels with experienced attorneys to maximize your recovery potential.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 card-hover bg-gradient-to-br from-white to-purple-50/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-purple-600/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Client Success</h3>
                <p className="text-gray-600 leading-relaxed">
                  Dedicated support team provides transparent communication and regular updates throughout your entire claim recovery journey.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="py-16 text-center border-t border-gray-200/50 animate-fade-in">
          <p className="text-gray-500 font-semibold mb-8">Trusted by leading insurance professionals</p>
          <div className="flex justify-center items-center space-x-12 opacity-50">
            {/* Placeholder for partner logos */}
            <div className="w-24 h-12 bg-gray-200 rounded-lg"></div>
            <div className="w-24 h-12 bg-gray-200 rounded-lg"></div>
            <div className="w-24 h-12 bg-gray-200 rounded-lg"></div>
            <div className="w-24 h-12 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
