import { createContext, useContext, useState, useEffect } from "react";
import { loadData, saveData } from "../utils/storage";
import { computeHash } from "../utils/fnv1a";
import { genId, genTransferId } from "../utils/helpers";
import { createSeedData } from "../data/seedData";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setData] = useState(() => {
    const saved = loadData();
    if (saved && Object.keys(saved.properties || {}).length > 0) return saved;
    const seed = createSeedData();
    saveData(seed);
    return seed;
  });

  useEffect(() => { saveData(data); }, [data]);

  const addProperty = (fields) => {
    const id   = fields.id?.trim() || genId();
    const prop = {
      id,
      owner:        fields.owner.trim(),
      pan:          fields.pan?.trim().toUpperCase() || "",
      area:         Number(fields.area),
      location:     fields.location.trim(),
      district:     fields.district?.trim() || "",
      state:        fields.state?.trim()    || "",
      registeredAt: new Date().toISOString(),
      status:       "active",
    };
    prop.hash = computeHash(prop);
    const entry = { propertyId: id, action: "REGISTERED", from: null, to: prop.owner, timestamp: prop.registeredAt, note: "Property registered in DigiTerra" };
    setData(d => ({ ...d, properties: { ...d.properties, [id]: prop }, history: [entry, ...d.history] }));
    return prop;
  };

  const editProperty = (id, updates) => {
    const prop = data.properties[id];
    if (!prop) return false;
    const updated = { ...prop, ...updates };
    updated.hash = computeHash(updated);
    const entry = { propertyId: id, action: "EDITED", from: null, to: null, timestamp: new Date().toISOString(), note: "Property details updated by admin" };
    setData(d => ({ ...d, properties: { ...d.properties, [id]: updated }, history: [entry, ...d.history] }));
    return true;
  };

  const deleteProperty = (id) => {
    const entry = { propertyId: id, action: "DELETED", from: null, to: null, timestamp: new Date().toISOString(), note: "Property deleted by admin" };
    setData(d => {
      const { [id]: _, ...rest } = d.properties;
      return { ...d, properties: rest, history: [entry, ...d.history] };
    });
  };

  const transferOwnership = (id, newOwner, newPan) => {
    const prop = data.properties[id];
    if (!prop) return false;
    const updated = { ...prop, owner: newOwner.trim(), pan: newPan?.trim().toUpperCase() || prop.pan, status: "active" };
    updated.hash  = computeHash(updated);
    const entry   = { propertyId: id, action: "TRANSFERRED", from: prop.owner, to: newOwner, timestamp: new Date().toISOString(), note: `Transferred from ${prop.owner} to ${newOwner}` };
    setData(d => ({ ...d, properties: { ...d.properties, [id]: updated }, history: [entry, ...d.history] }));
    return true;
  };

  const createTransferRequest = (propertyId, requestedBy, newOwnerName, newOwnerPan, note) => {
    const prop = data.properties[propertyId];
    if (!prop) return false;
    const req = {
      id: genTransferId(), propertyId, requestedBy,
      currentOwner: prop.owner,
      newOwnerName: newOwnerName.trim(),
      newOwnerPan:  newOwnerPan?.trim().toUpperCase() || "",
      note:         note?.trim() || "",
      status:       "pending",
      requestedAt:  new Date().toISOString(),
      resolvedAt:   null, resolveNote: "",
    };
    setData(d => ({ ...d, transferRequests: [req, ...d.transferRequests] }));
    return req;
  };

  const resolveTransferRequest = (reqId, approved, resolveNote = "") => {
    const req = data.transferRequests.find(r => r.id === reqId);
    if (!req) return false;
    if (approved) transferOwnership(req.propertyId, req.newOwnerName, req.newOwnerPan);
    setData(d => ({
      ...d,
      transferRequests: d.transferRequests.map(r =>
        r.id === reqId
          ? { ...r, status: approved ? "approved" : "rejected", resolvedAt: new Date().toISOString(), resolveNote }
          : r
      ),
    }));
    return true;
  };

  const verifyIntegrity = (id) => {
    const prop = data.properties[id];
    if (!prop) return { ok: false, stored: "—", computed: "—", msg: "Not found" };
    const computed = computeHash(prop);
    const ok       = computed === prop.hash;
    const entry    = { propertyId: id, action: "VERIFIED", from: null, to: null, timestamp: new Date().toISOString(), note: ok ? "Integrity check passed" : "⚠ TAMPER DETECTED" };
    setData(d => ({ ...d, history: [entry, ...d.history] }));
    return { ok, stored: prop.hash, computed };
  };

  const stats = {
    total:     Object.keys(data.properties).length,
    transfers: data.history.filter(h => h.action === "TRANSFERRED").length,
    verified:  data.history.filter(h => h.action === "VERIFIED").length,
    pending:   data.transferRequests.filter(r => r.status === "pending").length,
  };

  return (
    <DataContext.Provider value={{
      data, stats,
      addProperty, editProperty, deleteProperty,
      transferOwnership, createTransferRequest, resolveTransferRequest,
      verifyIntegrity,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() { return useContext(DataContext); }