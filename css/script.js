// Buat foem pengumpulan 

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const gender = form.gender.value;
    const dob = form.dob.value;
    const message = form.message.value.trim();

    if (!name || !gender || !dob || !message) {
        alert("Please complete all the fields.");
        return;
    }

    const resultContainer = document.getElementById("form-result");
    resultContainer.classList.remove("hidden");

    resultContainer.innerHTML = `
        <div class="sm:flex sm:justify-between sm:gap-4 lg:gap-6">
            <div class="mt-4 sm:mt-0">
                <h3 class="text-lg font-medium text-pretty text-gray-900">
                    Message from <span class="text-indigo-600">${name}</span>
                </h3>
                <p class="mt-1 text-sm text-gray-700">Gender: ${gender}</p>
                <p class="text-sm text-gray-700">Date of Birth: ${dob}</p>
                <p class="mt-4 line-clamp-3 text-sm text-pretty text-gray-700">${message}</p>
            </div>
        </div>

        <dl class="mt-6 flex gap-4 lg:gap-6">
            <div class="flex items-center gap-2">
                <dt class="text-gray-700">
                    <svg class="size-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                    </svg>
                </dt>
                <dd class="text-xs text-gray-700">${new Date().toLocaleDateString()}</dd>
            </div>

            <div class="flex items-center gap-2">
                <dt class="text-gray-700">
                    <svg class="size-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                    </svg>
                </dt>
                <dd class="text-xs text-gray-700">Just Now</dd>
            </div>
        </dl>
    `;

    form.reset();
});
