const projectsList = document.querySelector("#projects-list");
const lastUpdated = document.querySelector("#last-updated");

// Update the last updated date in the footer
if (lastUpdated) {
    const modifiedDate = new Date(document.lastModified);

    if (!Number.isNaN(modifiedDate.getTime())) {
        const day = String(modifiedDate.getDate()).padStart(2, "0");
        const month = String(modifiedDate.getMonth() + 1).padStart(2, "0");
        const year = String(modifiedDate.getFullYear()).slice(-2);

        lastUpdated.textContent = `${day}/${month}/${year}`;
    }
}

// Fetch and display the list of projects
if (projectsList) {
    fetch("/projects")
        .then(response => {
            if (!response.ok) {
                throw new Error(`Projects request failed (${response.status})`);
            }

            return response.json();
        })
        .then(projects => {
            projects.forEach(project => {
                const item = document.createElement("li");
                const name = document.createElement("strong");
                const description = document.createElement("p");

                name.textContent = project.name;
                description.textContent = project.description;
                item.append(name, description);
                projectsList.append(item);
            });
        })
        .catch(error => {
            console.error("Unable to load projects:", error);
            projectsList.textContent = "Projects could not be loaded. Please try again later.";
        });
}