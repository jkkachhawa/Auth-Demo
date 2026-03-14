export default function InputField({
    label,
    type="text",
    register,
    name,
    error
}){
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
                {label}
            </label>
            <input
                type={type}
                {...register(name)}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {
                error && (
                    <p className="text-red-500 text-sm mt-1">
                        {error.message}
                    </p>
                )
            }
        </div>
    );
}