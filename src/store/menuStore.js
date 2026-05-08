import { create } from 'zustand';

const useMenuStore = create((set) => ({
  categories: [],
  menuItems: [],
  loading: false,
  error: null,
  
  setCategories: (categories) => set({ categories }),
  setMenuItems: (menuItems) => set({ menuItems }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  addCategory: (category) => set((state) => ({
    categories: [...state.categories, category]
  })),
  
  updateCategory: (id, updates) => set((state) => ({
    categories: state.categories.map(cat => 
      cat._id === id ? { ...cat, ...updates } : cat
    )
  })),
  
  deleteCategory: (id) => set((state) => ({
    categories: state.categories.filter(cat => cat._id !== id)
  })),
  
  addMenuItem: (item) => set((state) => ({
    menuItems: [...state.menuItems, item]
  })),
  
  updateMenuItem: (id, updates) => set((state) => ({
    menuItems: state.menuItems.map(item => 
      item._id === id ? { ...item, ...updates } : item
    )
  })),
  
  deleteMenuItem: (id) => set((state) => ({
    menuItems: state.menuItems.filter(item => item._id !== id)
  }))
}));

export default useMenuStore;
