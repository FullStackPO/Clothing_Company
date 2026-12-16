import React from 'react'

const ContinueWithGoogle = () => {
  return (
     <a href="/api/auth/google">
      <button
      type="button"
      className="w-full flex items-center justify-center gap-3
      bg-white text-gray-800 font-semibold
      border border-gray-300 rounded-lg
      py-3 px-4 shadow-sm
      hover:bg-gray-50 hover:shadow-md
      active:scale-[0.98]
      transition-all duration-200"
    >
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        alt="Google"
        className="w-5 h-5"
      />

      <span>Continue with Google</span>
    </button>
    </a>
  )
}

export default ContinueWithGoogle
