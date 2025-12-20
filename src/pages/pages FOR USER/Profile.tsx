import { Mail, Phone, MapPin, Calendar, Edit, Shield, Award, Globe } from 'lucide-react';

const Profile = () => {
  const stats = [
    { label: 'Trips Completed', value: '12', icon: Award },
    { label: 'Countries Visited', value: '8', icon: Globe },
    { label: 'Reviews Written', value: '15', icon: Shield },
    { label: 'Member Since', value: '2023', icon: Calendar },
  ];

  const reviews = [
    {
      id: 1,
      property: 'Luxury Beach Villa',
      location: 'Bali, Indonesia',
      rating: 5,
      comment: 'Amazing property with stunning ocean views! The host was incredibly welcoming.',
      date: 'Nov 2024',
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 2,
      property: 'Mountain Retreat',
      location: 'Swiss Alps',
      rating: 5,
      comment: 'Perfect location for a winter getaway. Cozy and well-equipped.',
      date: 'Oct 2024',
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">Manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center text-white text-4xl font-bold mx-auto">
                  SJ
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center hover:bg-[#1E40AF] transition-colors shadow-lg">
                  <Edit className="w-5 h-5" />
                </button>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mt-4">Sarah Johnson</h2>
              <p className="text-sm text-gray-600 mt-1">Premium Member</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Shield className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">Verified Account</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-5 h-5 text-[#1E3A8A]" />
                <span>sarah.johnson@email.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-5 h-5 text-[#1E3A8A]" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin className="w-5 h-5 text-[#1E3A8A]" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar className="w-5 h-5 text-[#1E3A8A]" />
                <span>Joined January 2023</span>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors">
              Edit Profile
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
            <h3 className="font-bold text-gray-900 mb-4">Achievements</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon className="w-6 h-6 text-[#1E3A8A]" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-600 mt-1">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">About Me</h3>
            <p className="text-gray-600 leading-relaxed">
              Travel enthusiast with a passion for exploring new cultures and cuisines. I love discovering hidden gems and meeting locals wherever I go. When I'm not traveling, you can find me planning my next adventure or sharing travel stories with friends.
            </p>
            <button className="mt-4 text-[#1E3A8A] text-sm font-medium hover:underline">
              Edit Bio
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">My Reviews</h3>
              <span className="text-sm text-gray-600">{reviews.length} reviews</span>
            </div>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex gap-4">
                    <img
                      src={review.image}
                      alt={review.property}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.property}</h4>
                          <p className="text-sm text-gray-600">{review.location}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-400">★</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-2">{review.comment}</p>
                      <p className="text-xs text-gray-500 mt-2">{review.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
