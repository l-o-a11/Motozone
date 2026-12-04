import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,

      // Selected motorcycle compatibility context
      selectedVehicle: {
        brandId: 'mv-agusta',
        modelId: 'agusta-bravo-1000-rr',
        displacement: '998 cc',
        year: 2026,
      },

      // Active part selected in the 2D/3D explorer
      selectedPartId: 'motor',

      setSelectedVehicle: (vehiclePatch) =>
        set((state) => ({
          selectedVehicle: { ...state.selectedVehicle, ...vehiclePatch },
        })),

      resetSelectedVehicle: () =>
        set({
          selectedVehicle: {
            brandId: 'mv-agusta',
            modelId: 'agusta-bravo-1000-rr',
            displacement: '998 cc',
            year: 2026,
          },
        }),

      setSelectedPartId: (partId) => set({ selectedPartId: partId }),

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      addItem: (product, quantity = 1, activeBikeLabel = null) => {
        set((state) => {
          const existingIndex = state.items.findIndex((item) => item.id === product.id);
          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + quantity,
            };
            return { items: updated, isCartOpen: true };
          }
          return {
            items: [
              ...state.items,
              {
                ...product,
                quantity,
                addedForBike: activeBikeLabel,
              },
            ],
            isCartOpen: true,
          };
        });
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () =>
        get().items.reduce((acc, item) => acc + item.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    }),
    {
      name: 'motozone-3d-cart-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        selectedVehicle: state.selectedVehicle,
      }),
    }
  )
);
