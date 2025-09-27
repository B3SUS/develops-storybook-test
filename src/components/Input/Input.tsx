import React, {useState} from "react";
import {cn} from "@/lib/utils";

export interface InputProps {
    value?: string;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    maxLength?: number;
    minLength?: number;
    label?: string;
    helperText?: string;
    errorMessage?: string;
    variant?: 'filled' | 'outlined' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    showPasswordToggle?: boolean;
    showClearButton?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClear?: () => void;
}

export const Input = ({
                          className,
                          value = '',
                          onChange,
                          onClear,
                          label,
                          showPasswordToggle,
                          size = 'md',
                          errorMessage,
                          helperText,
                          variant = 'outlined',
                          showClearButton = false,
                          type = 'text',
                          placeholder,
                          disabled = false,
                          ...props
                      }: InputProps) => {

    const [showPassword, setShowPassword] = useState(false)
    const [inputId] = useState(() => `input-${Math.random().toString(36)}`)
    const [labelId] = useState(() => `label-${inputId}`);
    const [helperId] = useState(() => `helper-${inputId}`);
    const [errorId] = useState(() => `error-${inputId}`);

    const isPassword = type === 'password';
    const inputType = isPassword && showPasswordToggle ? (showPassword ? 'text' : 'password') : type;
    const hasValue = value !== undefined && value !== '';
    const hasError = errorMessage;

    const baseInputClasses = cn(
        'w-full transition-all duration-200 ease-in-out font-medium',
        'focus:outline-none focus:ring-2 focus:ring-offset-0',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'placeholder:text-gray-400 dark:placeholder:text-gray-500'
    );

    const sizeClasses = {
        sm: 'px-3 py-2 text-sm',
        md: 'px-4 py-3 text-base',
        lg: 'px-5 py-4 text-lg',
    }

    const variantClasses = {
        filled: cn(
            'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
            'focus:bg-white dark:focus:bg-gray-900 focus:border-primary-500 dark:focus:border-primary-400',
            'hover:bg-gray-100 dark:hover:bg-gray-700',
            hasError && 'border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400'
        ),
        outlined: cn(
            'bg-transparent border border-gray-300 dark:border-gray-600',
            'focus:border-primary-500 dark:focus:border-primary-400',
            'hover:border-gray-400 dark:hover:border-gray-500',
            hasError && 'border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400'
        ),
        ghost: cn(
            'bg-transparent border-b border-gray-300 dark:border-gray-600',
            'focus:border-primary-500 dark:focus:border-primary-400',
            'hover:border-gray-400 dark:hover:border-gray-500',
            'rounded-none',
            hasError && 'border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400'
        ),
    }

    const focusRingClasses = {
        filled: 'focus:ring-primary-500/20 dark:focus:ring-primary-400/20',
        outlined: 'focus:ring-primary-500/20 dark:focus:ring-primary-400/20',
        ghost: 'focus:ring-primary-500/20 dark:focus:ring-primary-400/20',
    };

    const inputClasses = cn(
        baseInputClasses,
        sizeClasses[size],
        variantClasses[variant],
        focusRingClasses[variant],
        variant !== 'ghost' && 'rounded-lg',
        className
    );

    const labelClasses = cn(
        'block font-medium transition-colors duration-200',
        size === 'sm' && 'text-sm mb-1',
        size === 'md' && 'text-sm mb-2',
        size === 'lg' && 'text-base mb-2',
        hasError ? 'text-red-600 dark:text-red-400' : 'text-gray-700 dark:text-gray-300'
    );

    const helperTextClasses = cn(
        'text-sm transition-colors duration-200',
        size === 'sm' && 'mt-1',
        size === 'md' && 'mt-2',
        size === 'lg' && 'mt-2',
        hasError ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
    );


    const handleClear = () => {
        if (onClear) {
            onClear()
        } else if (onChange) {
            const event = {
                target: {value: ''},
            } as React.ChangeEvent<HTMLInputElement>
            onChange(event)
        }
    }

    const handlePasswordVisibility = () => {
      setShowPassword(!showPassword)
    }
    return (
        <div className={'w-full'}>

            {/*Show Label*/}
            {label && (
                <label id={labelId} htmlFor={inputId} className={labelClasses}>
                    {label}
                </label>
            )}

            {/*Input*/}
            <div className={'relative'}>
                <input className={inputClasses}
                       id={inputId}
                       type={inputType}
                       placeholder={placeholder}
                       onChange={onChange}
                       value={value}
                       disabled={disabled}
                       {...props}/>

                {/*Clear Button*/}
                {showClearButton && hasValue && !disabled && (
                    <button
                        type='button'
                        onClick={handleClear}
                        className='absolute right-3 translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                             className="lucide lucide-circle-x-icon lucide-circle-x">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="m15 9-6 6"/>
                            <path d="m9 9 6 6"/>
                        </svg>
                    </button>
                )}

                {/*Toggle Show Password*/}
                {showPasswordToggle && isPassword && !disabled && (
                    <button
                    type='button'
                    onClick={handlePasswordVisibility}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                 fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                 strokeLinejoin="round" className="lucide lucide-eye-icon lucide-eye">
                                <path
                                    d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                 fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                 strokeLinejoin="round" className="lucide lucide-eye-closed-icon lucide-eye-closed">
                                <path d="m15 18-.722-3.25"/>
                                <path d="M2 8a10.645 10.645 0 0 0 20 0"/>
                                <path d="m20 15-1.726-2.05"/>
                                <path d="m4 15 1.726-2.05"/>
                                <path d="m9 18 .722-3.25"/>
                            </svg>
                        )}
                    </button>
                )}

                {/*Helper Text*/}
                {helperText && !errorMessage && (
                    <p className={helperTextClasses} id={helperId}>
                        {helperText}
                    </p>
                )}

                {/* Error Message */}
                {errorMessage && (
                    <p className={cn(helperTextClasses, 'text-red-600 dark:text-red-400')} id={errorId}>
                        {errorMessage}
                    </p>
                )}
            </div>
        </div>
    )
}