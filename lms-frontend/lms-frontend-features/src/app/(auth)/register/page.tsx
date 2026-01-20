'use client';
import React from 'react';
import { AnimatedBackground } from '../login/componants/AnimatedHeader';
import { RegisterHeader } from '../login/componants/RegisterHearder';
import { InputField } from '@/components/ui/Field';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { toast } from 'sonner';
import { useRegisterMutation } from '@/features/user/userApi';
import { useRouter } from 'next/navigation';
import { RegisterInput } from '@/schemas/register.schema';
import { useSearchParams } from 'next/navigation';



const Register: React.FC = () => {
  const [focusedField, setFocusedField] = React.useState<string>('');
  // State for toggling password visibility
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const navigate = useRouter();
  const [userRegister, { isLoading, isError }] = useRegisterMutation();
  
  // Safely get 'type' parameter
  const isClient = typeof window !== 'undefined';
  const params = isClient ? new URLSearchParams(window.location.search).get('type') : null;
  console.log('Redirect Param:', params);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '', 
      role: 'STUDENT',
    },
  });

  React.useEffect(() => {
    setValue('role', registrationType === 'instructor' ? 'INSTRUCTOR' : 'STUDENT');
  }, [registrationType, setValue]);

  const onSubmit = async (data: RegisterInput) => {
    console.log('Registration Data:', data);
    // Destructure confirmPassword out of the data object for API call
    const { confirmPassword, ...rest } = data;
    
    // Check if passwords match locally before API call (if Zod is configured for this, it handles it, but checking here is extra safety)
    if (rest.password !== confirmPassword) {
      toast.error('Passwords do not match.', { position: 'top-right', duration: 3000 });
      return; 
    }

    try {
        const res = await userRegister(rest).unwrap();
        console.log('Registration Response:', res);
        toast.success(res?.message || 'Registration successful!', { position: 'top-right', duration: 3000 });
        navigate.push('/login');
    } catch (error: unknown) {
        // Log full error for debugging
        console.error('Registration failed - Full error:', JSON.stringify(error, null, 2));
        console.error('Registration failed - Error type:', typeof error);
        console.error('Registration failed - Error object:', error);
        
        // Extract error message from RTK Query error structure
        // RTK Query errors have the structure: { status: number, data: { message: string, ... } }
        let errorMessage = 'Registration failed. Please check your details.';
        
        if (error && typeof error === 'object') {
          const rtkError = error as { 
            data?: { 
              message?: string; 
              error?: string;
              success?: boolean;
            }; 
            status?: number;
            error?: string;
          };
          
          // Try multiple paths to get the error message
          errorMessage = 
            rtkError?.data?.message || 
            rtkError?.data?.error ||
            rtkError?.error ||
            errorMessage;
        }
        
        toast.error(errorMessage, { position: 'top-right', duration: 3000 });
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 flex items-center justify-center p-4 relative overflow-hidden'>
      <AnimatedBackground />
      <div className='relative w-full max-w-md'>
        <div className='bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20'>
          <RegisterHeader />

          <form onSubmit={handleSubmit(onSubmit)} className='space-y-6 mt-6'>

            {/* First Name */}
            <InputField
              id='firstName'
              label='First Name'
              type='text'
              placeholder='Enter your first name'
              icon={<User />}
              error={errors.firstName?.message}
              register={register('firstName')} // Zod handles required message
              focused={focusedField === 'firstName'}
              onFocus={() => setFocusedField('firstName')}
              onBlur={() => setFocusedField('')}
            />
            {/* Last Name */}
            <InputField
              id='lastName'
              label='Last Name'
              type='text'
              placeholder='Enter your last name'
              icon={<User />}
              error={errors.lastName?.message}
              register={register('lastName')} // Zod handles required message
              focused={focusedField === 'lastName'}
              onFocus={() => setFocusedField('lastName')}
              onBlur={() => setFocusedField('')}
            />

            {/* Email */}
            <InputField
              id='email'
              label='Email Address'
              type='email'
              placeholder='Enter your email'
              icon={<Mail />}
              error={errors.email?.message}
              register={register('email')} // Zod handles validation
              focused={focusedField === 'email'}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField('')}
            />

            {/* Password - With Eye Button */}
            <InputField
              id='password'
              label='Password'
              type={showPassword ? 'text' : 'password'}
              placeholder='Enter your password'
              icon={<Lock />}
              // RIGHT ACTION: Toggle visibility button
              rightAction={
                <div 
                  className='cursor-pointer text-gray-400 hover:text-gray-600 transition-colors' 
                  onClick={() => setShowPassword(prev => !prev)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              }
              error={errors.password?.message}
              register={register('password')} // Zod handles validation
              focused={focusedField === 'password'}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField('')}
            />

            {/* Confirm Password - With Eye Button */}
            <InputField
              id='confirmPassword'
              label='Confirm Password'
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder='Confirm your password'
              icon={<Lock />}
              // RIGHT ACTION: Toggle visibility button
              rightAction={
                <div 
                  className='cursor-pointer text-gray-400 hover:text-gray-600 transition-colors' 
                  onClick={() => setShowConfirmPassword(prev => !prev)}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              }
              error={errors.confirmPassword?.message}
              register={register('confirmPassword')} // Zod handles validation
              focused={focusedField === 'confirmPassword'}
              onFocus={() => setFocusedField('confirmPassword')}
              onBlur={() => setFocusedField('')}
            />

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full cursor-pointer bg-gradient-to-r from-violet-500 to-pink-500 text-white font-medium py-2 rounded-xl shadow-md hover:opacity-90 transition duration-200'
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>

            {/* Already have an account */}
            <p className='text-center text-sm text-gray-600'>
              Already have an account?{' '}
              <Link
                href='/login'
                className='text-violet-600 font-medium hover:underline'
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;