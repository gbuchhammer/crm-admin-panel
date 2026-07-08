'use client';

import { Lock, Unlock, AlertTriangle, ShieldAlert } from 'lucide-react';
import { BLOCK_REASONS, executeBlock, executeUnblock } from '../../../lib/mockApi';

const MIN_COMMENT = 5;
const MAX_COMMENT = 50;

export default function BloqueoDesbloqueoTab({ tab, onPatchTab }) {
  const { data, block, unblock } = tab;
  const isBlocked = data.estado === 'BLOQUEADO';

  const patchBlock = (patch) => onPatchTab({ block: { ...block, ...patch } });
  const patchUnblock = (patch) => onPatchTab({ unblock: { ...unblock, ...patch } });

  const blockValid =
    block.motivo &&
    block.comentario.trim().length >= MIN_COMMENT &&
    block.comentario.trim().length <= MAX_COMMENT;
  const unblockValid =
    unblock.comentario.trim().length >= MIN_COMMENT && unblock.comentario.trim().length <= MAX_COMMENT;

  const handleExecuteBlock = async () => {
    patchBlock({ executing: true });
    const result = await executeBlock({
      documento: data.dni,
      motivo: block.motivo,
      comentario: block.comentario.trim(),
    });
    onPatchTab({
      data: { estado: 'BLOQUEADO' },
      block: { ...block, executing: false, confirming: false, lastBlock: result },
    });
  };

  const handleExecuteUnblock = async () => {
    patchUnblock({ executing: true });
    await executeUnblock({ documento: data.dni, comentario: unblock.comentario.trim() });
    onPatchTab({
      data: { estado: 'ACTIVO' },
      unblock: { comentario: '', confirming: false, executing: false },
      block: { motivo: BLOCK_REASONS[0], comentario: '', confirming: false, executing: false, lastBlock: null },
    });
  };

  if (isBlocked) {
    return (
      <div className="bloqueo-tab">
        <div className="bloqueo-tab__intro">
          <ShieldAlert size={16} />
          <p>
            Esta cuenta se encuentra <strong>bloqueada</strong>
            {block.lastBlock?.motivo ? ` por el motivo ${block.lastBlock.motivo}` : ''}. Complete el
            comentario para ejecutar el desbloqueo.
          </p>
        </div>

        {block.lastBlock?.comentario && (
          <p className="bloqueo-tab__last-comment">“{block.lastBlock.comentario}”</p>
        )}

        <div className="bloqueo-tab__field">
          <label className="field-label" htmlFor="comentario-desbloqueo">
            Comentario *
            <span className="char-counter">{unblock.comentario.length}/{MAX_COMMENT}</span>
          </label>
          <textarea
            id="comentario-desbloqueo"
            className="textarea-standalone"
            rows={3}
            maxLength={MAX_COMMENT}
            placeholder={`Ingrese el detalle (${MIN_COMMENT} a ${MAX_COMMENT} caracteres)`}
            value={unblock.comentario}
            onChange={(e) => {
              patchUnblock({ comentario: e.target.value.slice(0, MAX_COMMENT), confirming: false });
            }}
          />
        </div>

        {!unblock.confirming ? (
          <button
            type="button"
            className="btn btn--accent"
            onClick={() => patchUnblock({ confirming: true })}
            disabled={!unblockValid}
          >
            <Unlock size={15} />
            Ejecutar Desbloqueo
          </button>
        ) : (
          <div className="block-confirm">
            <p>
              <AlertTriangle size={14} />
              ¿Confirmas desbloquear esta cuenta? El cliente recuperará el acceso normal a YP.
            </p>
            <div className="block-confirm__actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => patchUnblock({ confirming: false })}
                disabled={unblock.executing}
              >
                Cancelar
              </button>
              <button type="button" className="btn btn--accent" onClick={handleExecuteUnblock} disabled={unblock.executing}>
                {unblock.executing ? 'Ejecutando…' : 'Confirmar desbloqueo'}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bloqueo-tab">
      <p className="bloqueo-tab__desc">
        Complete la información requerida para ejecutar el bloqueo de la cuenta del cliente.
      </p>

      <div className="bloqueo-tab__field">
        <label className="field-label" htmlFor="motivo-bloqueo">
          Motivo de Bloqueo *
        </label>
        <select
          id="motivo-bloqueo"
          className="select-standalone"
          value={block.motivo}
          onChange={(e) => patchBlock({ motivo: e.target.value, confirming: false })}
        >
          <option value="">Seleccione un motivo</option>
          {BLOCK_REASONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="bloqueo-tab__field">
        <label className="field-label" htmlFor="comentario-bloqueo">
          Comentario *
          <span className="char-counter">{block.comentario.length}/{MAX_COMMENT}</span>
        </label>
        <textarea
          id="comentario-bloqueo"
          className="textarea-standalone"
          rows={3}
          maxLength={MAX_COMMENT}
          placeholder={`Ingrese el detalle (${MIN_COMMENT} a ${MAX_COMMENT} caracteres)`}
          value={block.comentario}
          onChange={(e) => patchBlock({ comentario: e.target.value.slice(0, MAX_COMMENT), confirming: false })}
        />
      </div>

      {!block.confirming ? (
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => patchBlock({ confirming: true })}
          disabled={!blockValid}
        >
          <Lock size={15} />
          Ejecutar Bloqueo
        </button>
      ) : (
        <div className="block-confirm">
          <p>
            <AlertTriangle size={14} />
            ¿Confirmas ejecutar el bloqueo <strong>{block.motivo}</strong> para este cliente? Esta
            acción restringirá el acceso a su cuenta.
          </p>
          <div className="block-confirm__actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => patchBlock({ confirming: false })}
              disabled={block.executing}
            >
              Cancelar
            </button>
            <button type="button" className="btn btn--danger" onClick={handleExecuteBlock} disabled={block.executing}>
              {block.executing ? 'Ejecutando…' : 'Confirmar bloqueo'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
