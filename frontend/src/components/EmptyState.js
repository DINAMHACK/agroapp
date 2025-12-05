export default function EmptyState({ icon, title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            {icon && (
                <div className="mb-4 text-gray-300">
                    {icon}
                </div>
            )}
            <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
            {description && (
                <p className="text-gray-500 mb-4 max-w-md">{description}</p>
            )}
            {action && action}
        </div>
    );
}
