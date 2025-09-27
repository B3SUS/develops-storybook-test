import {Meta, StoryObj} from "@storybook/nextjs";
import {Input} from "@/components/Input/Input";
import {useState} from "react";

const meta = {
    title: "Components/Input",
    component: Input,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Flexible input"
            }
        }
    },
    tags: ['autodocs'],

    argTypes: {
        variant: {
            control: {type: 'select'},
            options: ['filled', 'outlined', 'ghost'],
            description: 'Variant of the input field'
        },
        size: {
            control: {type: 'select'},
            options: ['sm', 'md', 'lg'],
            description: 'Size of the input'
        },
        type: {
            control: {type: "select"},
            options: ["text", "email", "password", "number", "tel", "url", "search"],
            description: "Type of input field"
        },
        placeholder: {
            control: {type: "text"},
            description: "Placeholder text for the input"
        },
        disabled: {
            control: {type: 'boolean'},
            description: "Disables the input"
        },
        className: {
            control: {type: "text"},
            description: "Additional CSS styling"
        },
        maxLength: {
            control: {type: 'number'},
            description: "Specifies the maximum length of input"
        },
        minLength: {
            control: {type: 'number'},
            description: "Specifies the minimum length of input"
        },
        showClearButton: {
            control: {type: 'boolean'},
            description: 'Enables or disables button to clear input'
        },
        value: {
            control: {type: 'text'}
        },
        label: {
            control: {type: 'text'},
            description: 'Label text for input'
        },
        helperText: {
            control: {type: 'text'},
            description: 'Helper text displayed below input'
        },
        errorMessage: {
            control: {type: 'text'},
            description: 'Error message displayed below input'
        },
        onChange: {
            action: 'changed',
            description: 'Callback fired when the input value changes'
        },
        showPasswordToggle: {
            control: {type: 'text'},
            description: 'Whether to show a password toggle button (only for password type)'
        }
    }
} satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        label: 'Username',
        placeholder: 'Enter your username'
    }
}

export const WithHelperText: Story = {
    args: {
        label: 'Username',
        placeholder: 'Enter your username',
        helperText: 'Username must be at least 3 characters long',
        minLength: 3
    },
};

export const WithError: Story = {
    args: {
        label: 'Search',
        placeholder: 'Search for something...',
        showClearButton: true,
        value: 'Sample search term',
        errorMessage: 'Error Message'
    },
}

export const PasswordWithToggle: Story = {
    args: {
        label: 'Password',
        placeholder: 'Enter your password',
        type: 'password',
        showPasswordToggle: true,
        value: 'password',
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Input',
        placeholder: 'This input is disabled',
        disabled: true,
        value: 'Disabled value',
    },
};

export const Sizes: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-md">
            <Input
                label="Small Input"
                placeholder="Small size"
                size="sm"
            />
            <Input
                label="Medium Input"
                placeholder="Medium size"
                size="md"
            />
            <Input
                label="Large Input"
                placeholder="Large size"
                size="lg"
            />
        </div>
    ),
};

export const Variants: Story = {
    render: () => (
        <div className="space-y-4 w-full max-w-md">
            <Input
                label="Filled Variant"
                placeholder="Filled input"
                variant="filled"
            />
            <Input
                label="Outlined Variant"
                placeholder="Outlined input"
                variant="outlined"
            />
            <Input
                label="Ghost Variant"
                placeholder="Ghost input"
                variant="ghost"
            />
        </div>
    ),
};


export const Interactive: Story = {
    render: () => {
        const [value, setValue] = useState('');
        const [error, setError] = useState('');
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value;
            setValue(newValue);


            if (newValue.length > 0 && newValue.length < 3) {
                setError('Input must be at least 3 characters long');
            } else {
                setError('');
            }
        }

        const handleClear = () => {
            setValue('')
            setError('');
        }

        return (
            <div className="space-y-4 w-full max-w-md">
                <Input
                    label='Interactive input'
                    placeholder={'Type more than 3 symbols'}
                    value={value}
                    onChange={handleChange}
                    showClearButton={true}
                    onClear={handleClear}
                    errorMessage={error}
                    helperText='This input will show error below 3 symbols'/>
            </div>
        )
    }
}