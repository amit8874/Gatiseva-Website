# TODO: Modify SubcategorySidebar to Show Categories and Subcategories

## Steps to Complete:
1. Add new state variables: allCategories, selectedCategory, sidebarMode, selectedSubcategories.
2. Fetch all categories on component mount.
3. Update fetchCategoryAndSubcategories to set selectedCategory and selectedSubcategories based on slug.
4. Modify SubcategorySidebar component to conditionally render categories or subcategories based on sidebarMode.
5. Add handleCategoryClick function to switch to subcategories mode.
6. Add a "Back" option in subcategories mode to return to categories.
7. Update product fetching and UI to reflect selected category.
8. Test the changes to ensure subcategories show even without products.
