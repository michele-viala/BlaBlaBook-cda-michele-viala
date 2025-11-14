<script lang="ts">
  import { X } from "@lucide/svelte";
  import ConfirmModal from "./ConfirmModal.svelte";
  
  interface Props {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
  }
  
  const { title, message, onConfirm, onCancel }: Props = $props();
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="modal-overlay" onclick={onCancel}>
  <div 
    class="modal-content" 
    onclick={(e) => e.stopPropagation()}
    role="dialog"
    aria-modal="true"
    tabindex="-1"
  >
    <button class="close-btn" onclick={onCancel} aria-label="Fermer">
      <X size={20} />
    </button>
    
    <h3>{title}</h3>
    <p>{message}</p>
    
    <div class="actions">
      <button class="btn-cancel" onclick={onCancel}>
        Annuler
      </button>
      <button class="btn-confirm" onclick={onConfirm}>
        Oui
      </button>
    </div>
  </div>
</div>

<style>
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: grid;
    place-items: center;
    z-index: 1000;
    backdrop-filter: blur(2px);
  }
  
  .modal-content {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    position: relative;
  }
  
  .close-btn {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    background: none;
    border: none;
    cursor: pointer;
    color: #666;
    padding: 0.25rem;
    display: flex;
    border-radius: 4px;
  }
  
  .close-btn:hover {
    background: #f3f4f6;
  }
  
  h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1.125rem;
    color: #111;
  }
  
  p {
    margin: 0 0 1.5rem 0;
    color: #666;
    line-height: 1.5;
  }
  
  .actions {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
  }
  
  .btn-cancel,
  .btn-confirm {
    padding: 0.5rem 1rem;
    border-radius: 6px;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: all 0.15s;
  }
  
  .btn-cancel {
    background: #f3f4f6;
    color: #374151;
  }
  
  .btn-cancel:hover {
    background: #e5e7eb;
  }
  
  .btn-confirm {
    background: #185250;
    color: white;
  }
  
  .btn-confirm:hover {
    background: #185250;
  }
</style>